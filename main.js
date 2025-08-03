let ism = prompt("Ismingizni kiriting:");
if (ism) {
  let harf = prompt("Bitta harf kiriting:");
  if (harf && harf.length === 1) {
    if (ism.toLowerCase().includes(harf.toLowerCase())) {
      alert(`"${harf}" harfi ismda bor`);
    } else {
      alert(`"${harf}" harfi ismda mavjud emas`);
    }
  } else {
    alert("Faqat bitta harf kiriting!");
  }
} else {
  alert("Ism kiritilmadi!");
}
