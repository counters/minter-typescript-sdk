import fs from "node:fs";
import path from "node:path";

interface EventSubject {
  type: string;
  number: number;
  height: string[];
}

export interface EventCase {
  height: number;
  types: string[];
}

export interface EventCaseSource {
  getCases(allHeights?: boolean): EventCase[];
}

export class FileEventCaseSource implements EventCaseSource {
  private readonly network: string;

  constructor(network: string) {
    this.network = network;
  }

  public getCases(allHeights = false): EventCase[] {
    const subjects = this.loadSubjects();
    const byHeight = new Map<number, Set<string>>();

    for (const subject of subjects) {
      const heights = allHeights ? subject.height : subject.height.slice(0, 1);
      for (const rawHeight of heights) {
        const height = Number(rawHeight);
        const types = byHeight.get(height) ?? new Set<string>();
        types.add(subject.type);
        byHeight.set(height, types);
      }
    }

    return [...byHeight.entries()].sort(([left], [right]) => left - right).map(([height, types]) => ({ height, types: [...types] }));
  }

  private loadSubjects(): EventSubject[] {
    const file = path.join(__dirname, "..", "resources", "subjects", this.network, "Events.js");
    const source = fs.readFileSync(file, "utf8");
    return JSON.parse(source.slice(source.indexOf("["))) as EventSubject[];
  }
}
