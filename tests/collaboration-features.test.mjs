import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const [html, app] = await Promise.all([
  readFile(new URL('../public/index.html', import.meta.url), 'utf8'),
  readFile(new URL('../public/app.js', import.meta.url), 'utf8'),
]);

test('approval inbox lists pending approvals and folds decided ones', () => {
  assert.match(html, /id="approval-inbox"/);
  assert.match(app, /function renderApprovalInbox\(\)/);
  assert.match(app, /item\.status === 'pending'/);
  assert.match(app, /approval-inbox-decided/);
  assert.match(app, /el\('details', 'approval-inbox-decided'\)/);
});

test('work board shows each person, presence and next step', () => {
  assert.match(html, /id="work-board"/);
  assert.match(app, /function renderWorkBoard\(\)/);
  assert.match(app, /work-board-row/);
  assert.match(app, /Waiting for approval: \{0\}/);
});

test('message search counts matches, highlights them and jumps to the next', () => {
  assert.match(html, /id="message-search"/);
  assert.match(html, /id="message-search-count"/);
  assert.match(html, /id="message-search-next"/);
  assert.match(app, /function updateMessageSearch\(\)/);
  assert.match(app, /message-search-match/);
  assert.match(app, /state\.searchIndex = \(state\.searchIndex \+ 1\) % matches\.length/);
});

test('unread divider is placed before the first unread message', () => {
  assert.match(app, /const unreadFrom = state\.unreadAtOpen > 0 && state\.unreadAtOpen < state\.messages\.length/);
  assert.match(app, /messageIndex === unreadFrom/);
  assert.match(app, /el\('div', 'unread-divider'\)/);
});

test('approval cards render from the server record, never message content', () => {
  assert.match(app, /const approval = state\.approvals\.get\(content\.approval_id\)/);
  assert.match(app, /card\.append\(el\('h3', '', approval\.title\)\)/);
  assert.match(app, /approvalButtons\(approval\.id, note\)/);
  assert.doesNotMatch(app, /content\.title/);
  assert.match(app, /Approval details could not be verified/);
});

test('approval inbox click opens exactly the clicked request', () => {
  assert.match(app, /showApprovalPopup\(item\.id\)/);
  assert.match(app, /function showApprovalPopup\(approvalId\)/);
  assert.match(app, /item\.id === approvalId && item\.status === 'pending'/);
});

test('work board shows real working/failed delivery signals', () => {
  assert.match(app, /signal\?\.failed_count/);
  assert.match(app, /signal\?\.working_count/);
  assert.match(app, /t\('Failed'\)/);
  assert.match(app, /t\('Working'\)/);
});

test('long messages collapse with an expand toggle', () => {
  assert.match(app, /message\.content\.length > 600 \|\| message\.content\.split\('\\n'\)\.length > 8/);
  assert.match(app, /bubble-collapsed/);
  assert.match(app, /message-expand/);
  assert.match(app, /aria-expanded/);
});

