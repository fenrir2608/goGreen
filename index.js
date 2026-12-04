import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";
import random from "random";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

// Always operate on the repo this script lives in, never on the caller's cwd.
const repoDir = dirname(fileURLToPath(import.meta.url));
const path = join(repoDir, "data.json");
const git = simpleGit(repoDir);

const markCommit = (x, y) => {
  const date = moment()
    .subtract(1, "y")
    .add(1, "d")
    .add(x, "w")
    .add(y, "d")
    .format();

  const data = {
    date: date,
  };

  jsonfile.writeFile(path, data, (err) => {
    if (err) throw err;
    git.add([path]).commit(date, { "--date": date });
  });
};

const makeCommits = (n) => {
  if (n === 0) {
    console.log("Done. Review with `git log`, then push yourself if you mean to.");
    return;
  }
  // 52 weeks (0..51) + 0..6 days keeps every date within the past year.
  const x = random.int(0, 51);
  const y = random.int(0, 6);
  const date = moment().subtract(1, "y").add(1, "d").add(x, "w").add(y, "d").format();

  const data = {
    date: date,
  };
  console.log(date);
  jsonfile.writeFile(path, data, (err) => {
    if (err) throw err;
    git.add([path]).commit(date, { "--date": date }, (err) => {
      if (err) throw err;
      makeCommits(n - 1);
    });
  });
};

makeCommits(100);
