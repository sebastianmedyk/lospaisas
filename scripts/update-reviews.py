#!/usr/bin/env python3
"""Refresh the Google review count + rating for lospaisastires.com.

Reads totalReviewCount / averageRating from the Google Business Profile API
(location Los Paisas Tires Shop), writes them to src/data/reviews.json (the ONE
place the numbers live) and mirrors them into public/llms.txt. Everything else
(constants, i18n, FAQ answers, blog posts, Reviews section) derives from the JSON.

Usage:
  python3 scripts/update-reviews.py            # dry run: show what would change
  python3 scripts/update-reviews.py --write    # write files in this checkout
  python3 scripts/update-reviews.py --push     # fresh clone of origin/redesign,
                                               # write, commit, push redesign + main
                                               # ONLY when the values changed
  --force   accept a change bigger than +/-25 reviews

Credentials: OAuth token of the shared GBP tooling (GBP_TOKEN env, default
/home/box/.secrets/api/gbp_token.json). Read-only call; secrets are never printed.
No review/AggregateRating schema is ever generated from these numbers.
"""
import argparse, datetime, json, os, re, subprocess, sys, tempfile

ACCOUNT = "109778091624844669580"
LOCATION = "5972870242583554847"  # Los Paisas Tires Shop
TOKEN = os.environ.get("GBP_TOKEN", "/home/box/.secrets/api/gbp_token.json")
BRANCH = "redesign"


def fetch():
    import requests
    t = json.load(open(TOKEN))
    r = requests.post(t.get("token_uri", "https://oauth2.googleapis.com/token"), data={
        "client_id": t["client_id"], "client_secret": t["client_secret"],
        "refresh_token": t["refresh_token"], "grant_type": "refresh_token"}, timeout=30)
    if r.status_code != 200:
        sys.exit(f"token refresh failed: HTTP {r.status_code}")
    x = requests.get(
        f"https://mybusiness.googleapis.com/v4/accounts/{ACCOUNT}/locations/{LOCATION}/reviews",
        headers={"Authorization": "Bearer " + r.json()["access_token"]}, params={"pageSize": 1}, timeout=30)
    if x.status_code != 200:
        sys.exit(f"reviews API failed: HTTP {x.status_code}")
    d = x.json()
    count, avg = int(d["totalReviewCount"]), float(d["averageRating"])
    return count, f"{round(avg + 1e-9, 1):.1f}"


def apply(root, count, rating, force):
    jp = os.path.join(root, "src/data/reviews.json")
    cur = json.load(open(jp))
    if not (1 <= count <= 100000) or not (1.0 <= float(rating) <= 5.0):
        sys.exit(f"implausible values {count} / {rating}, refusing")
    if abs(count - cur["reviewCount"]) > 25 and not force:
        sys.exit(f"change {cur['reviewCount']} -> {count} is > 25, use --force if real")
    llms_in_sync = f"Google rating: {rating} stars from {count} reviews." in open(os.path.join(root, "public/llms.txt"), encoding="utf8").read()
    if cur["reviewCount"] == count and cur["ratingValue"] == rating and llms_in_sync:
        print(f"no change ({count} reviews, {rating})")
        return False
    print(f"change: {cur['reviewCount']} / {cur['ratingValue']} -> {count} / {rating}")
    if cur["reviewCount"] != count or cur["ratingValue"] != rating:
        cur.update(reviewCount=count, ratingValue=rating, updatedAt=datetime.date.today().isoformat())
    return cur, jp


def write(root, cur, jp, count, rating):
    json.dump(cur, open(jp, "w"), indent=2, ensure_ascii=False)
    open(jp, "a").write("\n")
    lp = os.path.join(root, "public/llms.txt")
    s = open(lp, encoding="utf8").read()
    s2, n = re.subn(r"Google rating: [\d.]+ stars from \d+ reviews\.", f"Google rating: {rating} stars from {count} reviews.", s)
    if n != 1:
        sys.exit("llms.txt: rating sentence not found exactly once")
    open(lp, "w", encoding="utf8").write(s2)


def run(*a, cwd=None):
    return subprocess.run(a, cwd=cwd, check=True, capture_output=True, text=True).stdout.strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true")
    ap.add_argument("--push", action="store_true")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    count, rating = fetch()
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if a.push:
        remote = run("git", "remote", "get-url", "origin", cwd=here)
        with tempfile.TemporaryDirectory() as tmp:
            run("git", "clone", "-q", "--depth", "1", "-b", BRANCH, remote, tmp)
            res = apply(tmp, count, rating, a.force)
            if not res:
                return
            cur, jp = res
            write(tmp, cur, jp, count, rating)
            run("git", "add", "src/data/reviews.json", "public/llms.txt", cwd=tmp)
            run("git", "commit", "-q", "-m", f"chore: update Google reviews to {count} ({rating})", cwd=tmp)
            run("git", "pull", "-q", "--rebase", "origin", BRANCH, cwd=tmp)
            run("git", "push", "-q", "origin", BRANCH, cwd=tmp)
            run("git", "push", "-q", "origin", f"{BRANCH}:main", cwd=tmp)
            print(f"pushed {count} / {rating} to {BRANCH} and main; Workers Builds will deploy")
        return
    res = apply(here, count, rating, a.force)
    if res and a.write:
        write(here, res[0], res[1], count, rating)
        print("written (not committed)")


main()
