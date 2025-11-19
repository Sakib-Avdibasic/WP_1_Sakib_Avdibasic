const board = document.getElementById('board');
const addNoteBtn = document.getElementById('addNoteBtn');
const addImageBtn = document.getElementById('addImageBtn');
const addQuoteBtn = document.getElementById('addQuoteBtn');
const saveBtn = document.getElementById('saveBtn');
const clearBtn = document.getElementById('clearBtn');

const colors = ['color1', 'color2', 'color3', 'color4', 'color5', 'color6'];

const sampleImages = [
	'slike/stark.png',
	'slike/lannister.png',
	'slike/baratheon.png',
	'slike/tyrell.png',
];

const sampleQuotes = [
	'"Once you’ve accepted your flaws, no one can use them against you.“ - Tyrion Lannister',
	'"A reader lives a thousand lives before he dies. The man who never reads lives only one." - Jojen Reed',
	'"I was nothing at all. And when you’re nothing at all, there’s no reason to be afraid." - Samwell Tarly',
];

function makeDraggable(el) {
	let offsetX, offsetY;

	const delBtn = document.createElement('button');
	delBtn.textContent = 'x';
	delBtn.className = 'delete-btn';
	el.appendChild(delBtn);

	delBtn.addEventListener('click', e => {
		e.stopPropagation();
		el.remove();
	});

	el.addEventListener('mousedown', dragStart);

	function dragStart(e) {
		if (e.target === delBtn) return;
		offsetX = e.clientX - el.offsetLeft;
		offsetY = e.clientY - el.offsetTop;
		document.addEventListener('mousemove', drag);
		document.addEventListener('mouseup', dragEnd);
	}

	function drag(e) {
		e.preventDefault();
		el.style.left = e.clientX - offsetX + 'px';
		el.style.top = e.clientY - offsetY + 'px';
	}

	function dragEnd() {
		document.removeEventListener('mousemove', drag);
		document.removeEventListener('mouseup', dragEnd);
	}
}

addNoteBtn.addEventListener('click', () => {
	const noteContainer = document.createElement('div');
	noteContainer.className =
		'note-container ' + colors[Math.floor(Math.random() * colors.length)];
	const note = document.createElement('p');
	note.className = 'note';
	note.contentEditable = 'true';
	noteContainer.style.left = Math.random() * 500 + 'px';
	noteContainer.style.top = Math.random() * 300 + 'px';
	note.textContent = 'Napiši nešto...';
	makeDraggable(noteContainer);
	noteContainer.appendChild(note);
	board.appendChild(noteContainer);
});

addImageBtn.addEventListener('click', () => {
	const div = document.createElement('div');
	div.className = 'pinned-img';
	div.style.left = Math.random() * 400 + 'px';
	div.style.top = Math.random() * 250 + 'px';
	const img = document.createElement('img');
	img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];
	div.appendChild(img);
	makeDraggable(div);
	board.appendChild(div);
});

addQuoteBtn.addEventListener('click', () => {
	const q = document.createElement('div');
	q.className = 'quote';
	q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
	q.style.left = Math.random() * 400 + 'px';
	q.style.top = Math.random() * 250 + 'px';
	makeDraggable(q);
	board.appendChild(q);
});

saveBtn.addEventListener('click', saveBoard);

function saveBoard() {
	const items = [];
	document.querySelectorAll('#board > div').forEach(el => {
		const data = {
			type: el.classList.contains('note')
				? 'note'
				: el.classList.contains('quote')
				? 'quote'
				: 'image',
			className: el.className,
			html: el.innerHTML,
			left: el.style.left,
			top: el.style.top,
		};
		items.push(data);
	});
	localStorage.setItem('visionBoardItems', JSON.stringify(items));
	alert('Board saved!');
}

function loadBoard() {
	const data = localStorage.getItem('visionBoardItems');
	if (!data) return;
	const items = JSON.parse(data);
	items.forEach(item => {
		const div = document.createElement('div');
		div.className = item.className;
		div.style.left = item.left;
		div.style.top = item.top;
		div.innerHTML = item.html;
		if (item.type !== 'image') div.contentEditable = 'true';
		makeDraggable(div);
		board.appendChild(div);
	});
}
loadBoard();

clearBtn.addEventListener('click', () => {
	if (confirm('Clear the board?')) {
		board.innerHTML = '';
		localStorage.removeItem('visionBoardItems');
	}
});
