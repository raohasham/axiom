import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileProblem } from '../src/lib/internal/files.ts';

test('file hints support extension, MIME, wildcard and case-insensitive alternatives', () => {
	const archive = new File(['test'], 'project.TAR.GZ');
	const image = new File(['image'], 'file', { type: 'image/png' });
	const pdf = new File(['pdf'], 'paper', { type: 'application/pdf' });
	const files = [archive, image, pdf];
	assert.equal(fileProblem(files, 'image/*, APPLICATION/PDF , .tar.gz'), undefined);
	assert.equal(fileProblem([image], 'image/p')?.reason, 'type');
	assert.equal(fileProblem([archive], 'image/*')?.reason, 'type');
	assert.equal(fileProblem([pdf], '.pdf')?.reason, 'type');
	assert.equal(fileProblem(files), undefined);
});

test('file size and count bounds are inclusive, with one actionable failure at a time', () => {
	const empty = new File([], 'a.txt');
	const large = new File(['test'], 'b.txt');
	assert.equal(fileProblem([empty], undefined, 1, 0), undefined);
	assert.equal(fileProblem([empty, large], undefined, 2, 4), undefined);
	assert.deepEqual(fileProblem([empty, large], '.pdf', 1, 2), { reason: 'count', limit: 1 });
	assert.deepEqual(fileProblem([large], undefined, 2, 3), {
		reason: 'size',
		file: large,
		limit: 3
	});
});
