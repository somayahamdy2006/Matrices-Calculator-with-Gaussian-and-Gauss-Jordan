function createMatrix() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    let container = document.getElementById('matrixContainer');
    container.innerHTML = '';

    // إنشاء جدول HTML
    let table = document.createElement('table');
    table.id = 'matrixTable'; // مهم لقراءة المصفوفة
    for (let i = 0; i < rows; i++) {
        let tr = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            let td = document.createElement('td');
            let input = document.createElement('input');
            input.type = 'number';
            input.value = 0; // نملأ القيم الافتراضية بصفر
            input.id = `cell-${i}-${j}`;
            td.appendChild(input);
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}

// قراءة المصفوفة من الـ HTML
function readMatrix() {
    const table = document.getElementById('matrixTable');
    const rows = table.rows.length;
    const cols = table.rows[0].cells.length;
    let mat = [];
    for (let i = 0; i < rows; i++) {
        mat[i] = [];
        for (let j = 0; j < cols; j++) {
            const val = table.rows[i].cells[j].firstChild.value;
            mat[i][j] = parseFloat(val) || 0;
        }
    }
    return mat;
}

function displayMatrix(mat) {
    let html = '<table border="1" style="margin:auto; border-collapse: collapse;">';
    for (let i = 0; i < mat.length; i++) {
        html += '<tr>';
        for (let j = 0; j < mat[i].length; j++) {
            html += `<td style="padding:5px;">${mat[i][j].toFixed(2)}</td>`;
        }
        html += '</tr>';
    }
    html += '</table>';
    document.getElementById('result').innerHTML = html;
}

// حل بالجاوس
function gaussElimination() {
    let mat = readMatrix();
    let n = mat.length;
    let m = mat[0].length;

    for (let i = 0; i < n; i++) {
        // pivot
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(mat[k][i]) > Math.abs(mat[maxRow][i])) maxRow = k;
        }
        [mat[i], mat[maxRow]] = [mat[maxRow], mat[i]];

        // elimination
        for (let k = i + 1; k < n; k++) {
            if(mat[i][i] === 0) continue; // لتجنب القسمة على صفر
            let factor = mat[k][i] / mat[i][i];
            for (let j = i; j < m; j++) {
                mat[k][j] -= factor * mat[i][j];
            }
        }
    }

    displayMatrix(mat);
}

// حل بالجاوس-جوردن
function gaussJordan() {
    let mat = readMatrix();
    let n = mat.length;
    let m = mat[0].length;

    for (let i = 0; i < n; i++) {
        // pivot
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(mat[k][i]) > Math.abs(mat[maxRow][i])) maxRow = k;
        }
        [mat[i], mat[maxRow]] = [mat[maxRow], mat[i]];

        if(mat[i][i] === 0) continue; // لتجنب القسمة على صفر
        let diag = mat[i][i];
        for (let j = 0; j < m; j++) mat[i][j] /= diag;

        for (let k = 0; k < n; k++) {
            if (k !== i) {
                let factor = mat[k][i];
                for (let j = 0; j < m; j++) {
                    mat[k][j] -= factor * mat[i][j];
                }
            }
        }
    }

    displayMatrix(mat);
}
