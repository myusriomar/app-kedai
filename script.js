function hantarOrder() {
  const nama = document.getElementById("nama").value;
  const telefon = document.getElementById("telefon").value;
  const items = document.querySelectorAll("input[type=checkbox]:checked");

  if (!nama || !telefon || items.length === 0) {
    alert("Sila lengkapkan maklumat.");
    return;
  }

  let barang = [];
  items.forEach(item => barang.push(item.value));

  alert(
    "Order dihantar!\n\nNama: " + nama +
    "\nTelefon: " + telefon +
    "\nBarang: " + barang.join(", ")
  );
}
