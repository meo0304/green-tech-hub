const form = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const message = document.getElementById('message');
const statusBox = document.getElementById('formStatus');

function setError(input, messageText) {
  const wrapper = input.parentElement;
  const error = wrapper.querySelector('.error-message');
  error.textContent = messageText;
  input.classList.add('input-error');
}

function clearError(input) {
  const wrapper = input.parentElement;
  const error = wrapper.querySelector('.error-message');
  error.textContent = '';
  input.classList.remove('input-error');
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validateForm() {
  let isValid = true;
  statusBox.textContent = '';
  statusBox.className = 'form-status';

  if (fullName.value.trim().length < 2) {
    setError(fullName, 'Vui lòng nhập họ tên hợp lệ.');
    isValid = false;
  } else {
    clearError(fullName);
  }

  if (!isValidEmail(email.value)) {
    setError(email, 'Email không đúng định dạng.');
    isValid = false;
  } else {
    clearError(email);
  }

  if (message.value.trim().length < 10) {
    setError(message, 'Lời nhắn cần ít nhất 10 ký tự.');
    isValid = false;
  } else {
    clearError(message);
  }

  return isValid;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!validateForm()) {
    statusBox.textContent = 'Biểu mẫu còn lỗi. Vui lòng kiểm tra lại.';
    statusBox.classList.add('error');
    return;
  }

  statusBox.textContent = 'Gửi thông tin thành công! Green Tech Hub sẽ liên hệ sớm với bạn.';
  statusBox.classList.add('success');
  form.reset();
});














