import * as migration_20261217_064902_initial from './20261217_064902_initial';
import * as migration_20261217_112625_blog from './20261217_112625_blog';

export const migrations = [
  {
    up: migration_20261217_064902_initial.up,
    down: migration_20261217_064902_initial.down,
    name: '20261217_064902_initial',
  },
  {
    up: migration_20261217_112625_blog.up,
    down: migration_20261217_112625_blog.down,
    name: '20261217_112625_blog'
  },
];
