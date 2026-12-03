import jsonfile from "jsonfile";
import moment from "moment";
import { simpleGit } from "simple-git";
import random from "random";

const path = "./data.json";
const git = simpleGit();

const run = async () => {
  const start = moment("2026-01-01");
  const end = moment("2026-11-30");

  for (let day = start.clone(); day.isSameOrBefore(end); day.add(1, "d")) {
    const count = random.int(1, 34);
    for (let i = 0; i < count; i++) {
      // random time during the day so timestamps vary
      const date = day.clone().hour(random.int(8, 23)).minute(random.int(0, 59)).format();
      await jsonfile.writeFile(path, { date, n: i });
      await git.add([path]).commit(`practice commit ${date}`, { "--date": date });
    }
    console.log(day.format("YYYY-MM-DD"), count);
  }
  // await git.push(); // leave commented out until you actually want to push
};

run();