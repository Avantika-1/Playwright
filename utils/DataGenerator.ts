export class DataGenerator {
  static randomName(): string {
    const first = ['John', 'Jane', 'Alex', 'Chris', 'Sam'];
    const middle = ['Kumari', 'Mohan', 'Krishna', 'Tom', 'AB'];
    const last = ['Smith', 'Doe', 'Brown', 'Taylor', 'Wilson'];
    return `${first[Math.floor(Math.random() * first.length)]} ${middle[Math.floor(Math.random() * middle.length)]} ${last[Math.floor(Math.random() * last.length)]}`;
  }

  static randomPhone(): string {
    return `0${Math.floor(100000000 + Math.random() * 900000000)}`;
  }

  static randomItem<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }
}
