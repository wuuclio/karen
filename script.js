const 遮罩 = document.querySelector('#遮罩');
const 預約表單 = document.querySelector('#預約表單');
const 驗證表單 = document.querySelector('#驗證表單');
const 提示 = document.querySelector('#提示');
const 建案選擇 = document.querySelector('#建案選擇');

// 讓預約清單與畫面上的真實建案保持一致。
建案選擇.innerHTML = '<option>請選擇建案</option><option>三本千晴</option><option>國美森遇</option><option>松雍</option>';

// 開啟預約視窗時，同步帶入使用者剛剛點選的建案。
document.querySelectorAll('[data-開啟]').forEach(按鈕 => {
  按鈕.addEventListener('click', () => {
    遮罩.classList.add('開啟');
    const 建案 = 按鈕.dataset.建案;
    if (建案) {
      建案選擇.value = 建案;
      document.querySelector('#建案提示').textContent = `您正在預約「${建案}」，我們將以電話傳送驗證碼。`;
    }
  });
});

document.querySelector('.關閉').addEventListener('click', () => 遮罩.classList.remove('開啟'));
遮罩.addEventListener('click', 事件 => { if (事件.target === 遮罩) 遮罩.classList.remove('開啟'); });

預約表單.addEventListener('submit', 事件 => {
  事件.preventDefault();
  const 手機 = document.querySelector('#手機').value;
  if (!/^09\d{8}$/.test(手機)) {
    提示.textContent = '請輸入正確的十位數台灣手機號碼。';
    return;
  }
  預約表單.hidden = true;
  驗證表單.hidden = false;
  提示.textContent = '驗證碼已發送，請查看您的手機簡訊。';
});

驗證表單.addEventListener('submit', 事件 => {
  事件.preventDefault();
  const 驗證碼 = document.querySelector('#驗證碼').value;
  if (!/^\d{6}$/.test(驗證碼)) { 提示.textContent = '請輸入六位數驗證碼。'; return; }
  驗證表單.hidden = true;
  提示.textContent = '預約完成！專屬顧問將在一個工作天內與您聯繫。';
});

// 快速搜尋會優先顯示名稱符合的建案，方便體驗找房流程。
document.querySelector('#搜尋按鈕').addEventListener('click', () => {
  const 關鍵字 = document.querySelector('#搜尋輸入').value.trim();
  const 卡片 = document.querySelectorAll('.建案卡');
  let 有結果 = false;
  卡片.forEach(卡片 => {
    const 符合 = !關鍵字 || 卡片.dataset.名稱.includes(關鍵字) || 卡片.textContent.includes(關鍵字);
    卡片.style.display = 符合 ? '' : 'none';
    有結果 ||= 符合;
  });
  document.querySelector('#建案').scrollIntoView({ behavior: 'smooth' });
  if (!有結果) alert('目前沒有相符建案，歡迎留下資料讓顧問協助您。');
});

document.querySelector('#連結按鈕').addEventListener('click', () => {
  alert('感謝您的加入！LINE 專屬顧問即將為您服務。');
});

// 專家文章採同頁切換，維持網站只有三個簡單檔案。
const 首頁內容 = document.querySelector('#首頁');
const 專家文章頁 = document.querySelector('#專家文章頁');
const 頁尾 = document.querySelector('footer');
const 開啟文章頁 = () => {
  首頁內容.hidden = true;
  專家文章頁.hidden = false;
  頁尾.hidden = true;
  window.location.hash = '專家文章頁';
  window.scrollTo(0, 0);
};
document.querySelectorAll('.文章區 a, footer a[href="#文章"]').forEach(連結 => {
  連結.addEventListener('click', 事件 => { 事件.preventDefault(); 開啟文章頁(); });
});
document.querySelector('#返回首頁').addEventListener('click', () => {
  專家文章頁.hidden = true;
  首頁內容.hidden = false;
  頁尾.hidden = false;
  window.location.hash = '首頁';
  window.scrollTo(0, 0);
});
if (window.location.hash === '#專家文章頁') 開啟文章頁();

// 重新設計後的預約與搜尋互動。
const 新遮罩 = document.querySelector('#新遮罩');
document.querySelector('#新預約按鈕').addEventListener('click', () => 新遮罩.classList.add('開啟'));
document.querySelector('#行動區預約').addEventListener('click', () => 新遮罩.classList.add('開啟'));
document.querySelector('#關閉新預約').addEventListener('click', () => 新遮罩.classList.remove('開啟'));
新遮罩.addEventListener('click', 事件 => { if (事件.target === 新遮罩) 新遮罩.classList.remove('開啟'); });
document.querySelector('#發送新驗證').addEventListener('click', () => {
  const 手機 = document.querySelector('#新手機').value;
  document.querySelector('#新預約提示').textContent = /^09\d{8}$/.test(手機) ? '驗證碼已發送，顧問將盡快與您聯繫。' : '請輸入正確的十位數台灣手機號碼。';
});
document.querySelector('#新搜尋按鈕').addEventListener('click', () => {
  const 關鍵字 = document.querySelector('#新搜尋輸入').value.trim();
  document.querySelectorAll('#新建案列表 article').forEach(卡片 => {
    卡片.hidden = 關鍵字 && !卡片.dataset.搜尋.includes(關鍵字);
  });
  document.querySelector('#新建案').scrollIntoView({ behavior: 'smooth' });
});
