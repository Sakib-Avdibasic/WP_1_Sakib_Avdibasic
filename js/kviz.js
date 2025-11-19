const keyAnswers = {
	q1: ['a'],
	q2: ['th', 'tr', 'td'],
	q3: ['nav'],
	q4: ['id', 'class', 'type'],
	q5: ['b'],
};

function getCheckedValues(name) {
	const els = Array.from(document.querySelectorAll('[name="' + name + '"]'));
	if (!els.length) return [];
	if (els[0].type === 'radio') {
		const sel = els.find(e => e.checked);
		return sel ? [sel.value] : [];
	} else {
		return els.filter(e => e.checked).map(e => e.value);
	}
}

function arraysEqual(a, b) {
	if (a.length !== b.length) return false;
	const aa = a.slice().sort();
	const bb = b.slice().sort();
	return aa.every((v, i) => v === bb[i]);
}

document.getElementById('check').addEventListener('click', () => {
	const q1 = getCheckedValues('q1');
	const q2 = getCheckedValues('q2');
	const q3 = getCheckedValues('q3');
	const q4 = getCheckedValues('q4');
	const q5 = getCheckedValues('q5');

	const results = {
		q1: arraysEqual(q1, keyAnswers.q1),
		q2: arraysEqual(q2, keyAnswers.q2),
		q3: arraysEqual(q3, keyAnswers.q3),
		q4: arraysEqual(q4, keyAnswers.q4),
		q5: arraysEqual(q5, keyAnswers.q5),
	};

	const correctCount = Object.values(results).filter(Boolean).length;
	const out = document.getElementById('out');
	out.hidden = false;
	out.textContent = 'Tačnih odgovora: ' + correctCount + ' / 5';

	const explain = document.getElementById('explain');
	explain.textContent =
		'Ispravni odgovori: 1) HyperText Markup Language; 2) <th>, <tr>, <td>; 3) <nav>; 4) id, class, type; 5) <a href="example.com">Click</a>';
});
