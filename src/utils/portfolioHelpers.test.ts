import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  hasValidationErrors,
  buildMailtoHref,
  formatSessionDuration,
  filterItemsByCategory,
} from './portfolioHelpers';

test('validateContactForm rejects empty and malformed inputs', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm accepts valid input', () => {
  const errors = validateContactForm({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    subject: 'Full Stack Internship Opportunity',
    message: 'Hi, we would love to discuss an engineering internship role with our product team.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('buildMailtoHref properly encodes recipient, subject, and sender details', () => {
  const href = buildMailtoHref('hello@example.com', {
    name: 'Dev Patel',
    email: 'dev@company.com',
    subject: 'Project Inquiry & Quote',
    message: 'Looking for a Next.js web application.',
  });

  assert.ok(href.startsWith('mailto:hello@example.com?subject='));
  assert.ok(href.includes('Project%20Inquiry%20%26%20Quote'));
  assert.ok(href.includes('Dev%20Patel'));
  assert.ok(href.includes('dev%40company.com'));
});

test('formatSessionDuration formats seconds, minutes, and hours cleanly', () => {
  assert.equal(formatSessionDuration(0), '0s');
  assert.equal(formatSessionDuration(45), '45s');
  assert.equal(formatSessionDuration(125), '2m 05s');
  assert.equal(formatSessionDuration(3665), '1h 01m');
});

test('filterItemsByCategory returns all or matching category items', () => {
  const sample = [
    { id: 1, category: 'Full Stack' },
    { id: 2, category: 'Frontend' },
    { id: 3, category: 'Full Stack' },
  ];

  assert.equal(filterItemsByCategory(sample, 'All').length, 3);
  assert.equal(filterItemsByCategory(sample, 'Full Stack').length, 2);
  assert.equal(filterItemsByCategory(sample, 'Backend').length, 0);
});
