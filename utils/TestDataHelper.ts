import * as fs from 'fs';
import * as path from 'path';

export class TestDataHelper {
  static loadJson(fileName: string): any {
    const filePath = path.join(__dirname, '../test-data', fileName);
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  }
}
