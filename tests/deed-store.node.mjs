// After installing the existing dependencies, run with Node.js 22.16+:
// node --experimental-strip-types --test tests/deed-store.node.mjs
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

const storage = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: (key) => storage.delete(key),
  },
});

const { useAppStore } = await import('../src/store/useAppStore.ts');
const first = { date: '2026-12-27', icon: '🌸', text: 'Помог другу' };
const second = { date: '2026-12-28', icon: '⭐', text: 'Прочитал книгу' };
const key = 'good-deeds-storage';

beforeEach(() => {
  storage.clear();
  useAppStore.setState({ deeds: {} });
});

test('editing one day preserves the deed on a different day', () => {
  useAppStore.getState().addDeed(first);
  useAppStore.getState().addDeed(second);
  const edited = { ...first, text: 'Помог соседу' };
  useAppStore.getState().addDeed(edited);
  assert.deepEqual(useAppStore.getState().deeds, {
    [first.date]: edited,
    [second.date]: second,
  });
});

test('removing a day does not remove another day or recreate it on rehydration', async () => {
  useAppStore.getState().addDeed(first);
  useAppStore.getState().addDeed(second);
  useAppStore.getState().removeDeed(first.date);
  assert.deepEqual(useAppStore.getState().deeds, { [second.date]: second });
  const snapshot = storage.get(key);
  assert.ok(snapshot, 'deeds are written to storage');
  useAppStore.setState({ deeds: {} });
  storage.set(key, snapshot);
  await useAppStore.persist.rehydrate();
  assert.deepEqual(useAppStore.getState().deeds, { [second.date]: second });
  assert.equal(typeof useAppStore.getState().addDeed, 'function');
});
