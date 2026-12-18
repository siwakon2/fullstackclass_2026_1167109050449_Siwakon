document.getElementById("contactForm").addEventListener("submit", function(event) {

    // ป้องกันการรีเฟรชหน้าเว็บ
    event.preventDefault();

    // รับค่าจากช่องกรอกข้อมูล
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
    if (name === "" || email === "" || subject === "" || message === "") {

        alert("กรุณากรอกข้อมูลให้ครบถ้วน");

    } 
    // ตรวจสอบรูปแบบอีเมล
    else if (!document.getElementById("email").checkValidity()) {

        alert("กรุณากรอกอีเมลให้ถูกต้อง");

    } 
    // กรอกข้อมูลครบถ้วน
    else {

        alert("ส่งข้อความเสร็จสิ้น");

        // ล้างข้อมูลในฟอร์ม
        document.getElementById("contactForm").reset();

    }

});