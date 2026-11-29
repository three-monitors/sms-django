document.addEventListener('DOMContentLoaded', function () {
    const tables = document.querySelectorAll('table.sortable');

    tables.forEach(table => {
        const headers = table.querySelectorAll('th');
        const tbody = table.querySelector('tbody');

        if (!tbody) return;

        headers.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.classList.add('sortable-header');

            header.addEventListener('click', function () {
                sortTable(tbody, index);
            });
        });
    });
});

function sortTable(tbody, columnIndex) {
    const rows = Array.from(tbody.querySelectorAll('tr'));

    if (rows.length === 0) return;

    const isAscending = tbody.getAttribute('data-order') !== 'asc';

    rows.sort((a, b) => {
        const aText = a.cells[columnIndex].textContent.trim();
        const bText = b.cells[columnIndex].textContent.trim();

        const aNum = parseFloat(aText);
        const bNum = parseFloat(bText);

        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }

        return isAscending
            ? aText.localeCompare(bText, 'uk')
            : bText.localeCompare(aText, 'uk');
    });

    tbody.setAttribute('data-order', isAscending ? 'asc' : 'desc');

    rows.forEach(row => tbody.appendChild(row));
}