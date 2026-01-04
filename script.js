// Struktur data STACK
let stack = [];

function pushTugas() {
  let nama = document.getElementById("namaTugas").value;
  let deadline = document.getElementById("deadline").value;

  if (nama === "" || deadline === "") {
    alert("Isi semua data!");
    return;
  }

  // PUSH (menambah ke atas stack)
  stack.push({
    tugas: nama,
    deadline: deadline,
  });

  tampilkanStack();
  document.getElementById("namaTugas").value = "";
  document.getElementById("deadline").value = "";
}

function popTugas() {
  if (stack.length === 0) {
    alert("Stack kosong!");
    return;
  }

  // POP (menghapus data terakhir)
  stack.pop();
  tampilkanStack();
}

function tampilkanStack() {
  let tabel = document.getElementById("tabelTugas");
  tabel.innerHTML = "";

  stack.forEach((item, index) => {
    tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.tugas}</td>
                <td>${item.deadline}</td>
            </tr>
        `;
  });
}
