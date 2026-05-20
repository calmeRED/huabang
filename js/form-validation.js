function validateForm(event) {
  event.preventDefault();
  const form = document.getElementById('inquiry-form');
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;

  requiredFields.forEach(field => {
    const errorSpan = field.nextElementSibling;
    if (!field.value.trim()) {
      field.classList.add('error');
      if (errorSpan && errorSpan.classList.contains('error-text')) {
        errorSpan.style.display = 'block';
      }
      isValid = false;
    } else {
      field.classList.remove('error');
      if (errorSpan && errorSpan.classList.contains('error-text')) {
        errorSpan.style.display = 'none';
      }
    }
  });

  if (isValid) {
    submitForm(form);
  }

  return false;
}

function submitForm(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  console.log('Form submitted:', data);

  // 这里调用 Supabase 提交逻辑
  // saveInquiryToSupabase(data);

  alert('询价提交成功！我们将在 24 小时内与您联系。');
  form.reset();
}