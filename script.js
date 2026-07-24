// Lấy các phần tử cần thiết
const calculateBtn = document.getElementById('calculateBtn');
const resultBox = document.getElementById('result');
const bmiValueDisplay = document.getElementById('bmiValue');
const bmiCategoryDisplay = document.getElementById('bmiCategory');

// Gắn sự kiện khi bấm nút Tính BMI
calculateBtn.addEventListener('click', function() {
    // 1. Lấy giá trị từ ô input và chuyển đổi sang số thực (float)
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    // 2. Kiểm tra dữ liệu nhập vào có hợp lệ không (phải là số và lớn hơn 0)
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Vui lòng nhập số hợp lệ cho cân nặng và chiều cao!");
        return; // Dừng hàm tại đây nếu nhập sai
    }

    // 3. Thực hiện công thức tính BMI: Cân nặng / (Chiều cao * Chiều cao)
    const bmi = weight / (height * height);
    
    // Làm tròn kết quả để lấy 1 chữ số thập phân cho gọn (VD: 22.456 -> 22.5)
    const roundedBmi = bmi.toFixed(1); 

    // 4. Phân loại BMI
    let category = "";
    let colorCode = "";

    if (bmi < 18.5) {
        category = "Thiếu cân";
        colorCode = "#ffc107"; // Màu vàng
    } else if (bmi < 25) { 
        category = "Bình thường";
        colorCode = "#28a745"; // Màu xanh lá
    } else {
        category = "Thừa cân";
        colorCode = "#dc3545"; // Màu đỏ
    }

    // 5. Cập nhật giao diện với kết quả tính được
    bmiValueDisplay.textContent = roundedBmi;
    bmiCategoryDisplay.textContent = category;
    
    // Đổi màu chữ của phần loại cho sinh động
    bmiCategoryDisplay.style.color = colorCode;
    
    // Bỏ class 'hidden' để hiển thị khung kết quả
    resultBox.classList.remove('hidden');
});