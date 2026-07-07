// ==========================================
// IS M.5 TEACHERKAN - SCRIPT.JS (FIXED)
// ==========================================

// ===== CHAPTER 1 =====
function chapter1() {
    document.getElementById("page").innerHTML = `
        <h1 class="title">บทที่ 1</h1>
        <h2 class="subtitle">บทนำ</h2>

        <div class="form-group">
            <label>🚀 ชื่อโครงงาน</label>
            <input id="topic" type="text" placeholder="ระบุชื่อโครงงานของคุณ...">
        </div>

        <div class="form-group">
            <label>👨‍🚀 ผู้จัดทำ</label>
            <input id="student" type="text" placeholder="ชื่อ-นามสกุล">
        </div>

        <div class="form-group">
            <label>🛸 ชั้น ม.5/</label>
            <input id="room" type="text" placeholder="เช่น 1, 2, 3">
        </div>

        <div class="form-group">
            <label>🪐 ครูที่ปรึกษา</label>
            <input id="teacher" type="text" placeholder="ชื่อครูที่ปรึกษา">
        </div>

        <div class="form-group">
            <label>🌌 ที่มาและความสำคัญ</label>
            <textarea id="background" rows="10" placeholder="พิมพ์เนื้อหาที่มาและความสำคัญ..."></textarea>
        </div>

        <div class="form-group">
            <label>🎯 วัตถุประสงค์ของการศึกษาค้นคว้า</label>
            <p>1.</p> <input id="objective1" type="text" placeholder="ระบุวัตถุประสงค์ข้อที่ 1">
            <p>2.</p> <input id="objective2" type="text" placeholder="ระบุวัตถุประสงค์ข้อที่ 2">
        </div>

        <div class="form-group">
            <label>🔮 สมมุติฐาน</label>
            <textarea id="hypothesis" rows="4" placeholder="พิมพ์สมมุติฐานการวิจัย..."></textarea>
        </div>

        <div class="form-group">
            <label>📌 ขอบเขตของการศึกษาค้นคว้า</label>
            <div style="padding-left: 15px;">
                <label style="color:#2563eb;">- ขอบเขตด้านเนื้อหา</label>
                <input id="scope_content" type="text" placeholder="เพื่อศึกษา...">
                
                <label style="color:#2563eb;">- ขอบเขตด้านประชากรและกลุ่มตัวอย่าง</label>
                <div class="inline-inputs">
                    ประชากรได้แก่ <input id="population" type="text" style="width:250px;"> 
                    จำนวน <input id="populationCount" type="number" style="width:80px;"> คน
                </div>
                <div class="inline-inputs" style="margin-top:10px;">
                    กลุ่มตัวอย่างได้แก่ <input id="sample" type="text" style="width:250px;"> 
                    จำนวน <input id="sampleCount" type="number" style="width:80px;"> คน
                </div>
                
                <label style="color:#64748b; font-size:14px; margin-top:10px;">คัดเลือกโดยใช้วิธีการเลือกแบบแบ่งชั้น ดังต่อไปนี้:</label>
                <p>(1) ชั้นมัธยมศึกษาปีที่</p> <input id="class_tier1" type="text" placeholder="เช่น 5/1"> จำนวน <input id="class_count1" type="number" style="width:80px;"> คน
                <p>(2) ชั้นมัธยมศึกษาปีที่</p> <input id="class_tier2" type="text" placeholder="เช่น 5/2"> จำนวน <input id="class_count2" type="number" style="width:80px;"> คน
                <p>(3) ชั้นมัธยมศึกษาปีที่</p> <input id="class_tier3" type="text" placeholder="เช่น 5/3"> จำนวน <input id="class_count3" type="number" style="width:80px;"> คน
                <p>รวมทั้งสิ้น</p> <input id="total_sample" type="number" style="width:100px;"> คน
            </div>
        </div>

        <div class="form-group">
            <label>🛠️ เครื่องมือที่ใช้ในการวิจัย</label>
            <p>ใช้แบบทดสอบเกี่ยวกับ</p> <input id="tools_research" type="text" placeholder="ระบุเครื่องมือค้นคว้า...">
        </div>

        <div class="form-group">
            <label>📊 การวิเคราะห์ข้อมูล</label>
            <p>การวิเคราะห์ข้อมูลจากแบบตรวจสอบรายการ (Checklist) ใช้ในการ</p>
            <input id="data_analysis_detail" type="text" placeholder="ระบุวัตถุประสงค์การใช้ตรวจสอบรายการ...">
        </div>

        <div class="form-group">
            <label>🧬 ตัวแปรที่ใช้ในการศึกษาค้นคว้า</label>
            <p>ตัวแปรต้น :</p> <input id="independent_var" type="text">
            <p>ตัวแปรตาม :</p> <input id="dependent_var" type="text">
            <p>ตัวแปรควบคุม :</p> <input id="control_var" type="text">
        </div>

        <div class="form-group">
            <label>🌟 ประโยชน์ที่คาดว่าจะได้รับ</label>
            <p>1.</p> <input id="benefit1" type="text">
            <p>2.</p> <input id="benefit2" type="text">
            <p>3.</p> <input id="benefit3" type="text">
            <p>4.</p> <input id="benefit4" type="text">
            <p>5.</p> <input id="benefit5" type="text">
        </div>

        <div class="form-group">
            <label>📖 นิยามศัพท์เฉพาะ</label>
            <textarea id="definitions" rows="5" placeholder="พิมพ์นิยามศัพท์เฉพาะ..."></textarea>
        </div>
    `;
    autoSave();
}

// ===== CHAPTER 2 =====
function chapter2() {
    document.getElementById("page").innerHTML = `
        <h1 class="title">บทที่ 2</h1>
        <h2 class="subtitle">เอกสารและงานวิจัยที่เกี่ยวข้อง</h2>
        
        <p>ในการศึกษาเอกสารและงานวิจัยที่เกี่ยวข้องกับการศึกษาเรื่อง</p>
        <input id="c2_topic_name" type="text" placeholder="ระบุชื่อเรื่องที่ศึกษา...">

        <div class="form-group">
            <label>📋 หัวข้อสาระสำคัญที่ค้นคว้า</label>
            <p>1.</p> <input id="c2_h1" type="text">
            <div style="padding-left:20px;">
                <p>1.1</p> <input id="c2_h1_1" type="text">
                <p>1.2</p> <input id="c2_h1_2" type="text">
                <p>1.3</p> <input id="c2_h1_3" type="text">
            </div>
            
            <p style="margin-top:10px;">5. เอกสารงานวิจัยที่เกี่ยวข้อง</p>
            <div style="padding-left:20px;">
                <p>5.1</p> <input id="c2_h5_1" type="text" placeholder="งานวิจัยที่เกี่ยวข้องชิ้นที่ 1">
                <p>5.2</p> <input id="c2_h5_2" type="text" placeholder="งานวิจัยที่เกี่ยวข้องชิ้นที่ 2">
                <p>5.3</p> <input id="c2_h5_3" type="text" placeholder="งานวิจัยที่เกี่ยวข้องชิ้นที่ 3">
            </div>
        </div>
    `;
    autoSave();
}

// ===== CHAPTER 3 =====
function chapter3() {
    document.getElementById("page").innerHTML = `
        <h1 class="title">บทที่ 3</h1>
        <h2 class="subtitle">วิธีการดำเนินการศึกษาค้นคว้า</h2>
        
        <p>วิธีการดำเนินการศึกษาค้นคว้าเรื่อง</p>
        <input id="c3_topic_name" type="text" placeholder="ระบุชื่อเรื่อง...">

        <div class="form-group">
            <label>🔨 1. วัสดุอุปกรณ์</label>
            <p>1.</p> <input id="tool_item1" type="text">
            <p>2.</p> <input id="tool_item2" type="text">
        </div>

        <div class="form-group">
            <label>📝 2. วิธีการศึกษาค้นคว้า</label>
            <p>4.</p> <input id="process_item4" type="text" placeholder="ขั้นตอนที่ 4...">
        </div>

        <div class="form-group">
            <label>📊 3. สถิติที่ใช้ในการวิเคราะห์ข้อมูล</label>
            <p>กลุ่มผู้ค้นคว้าได้ทำการเก็บข้อมูลโดยใช้</p> 
            <input id="c3_collection_tool" type="text" placeholder="เช่น แบบสอบถาม...">
        </div>
    `;
    autoSave();
}

// ===== CHAPTER 4 =====
function chapter4() {
    document.getElementById("page").innerHTML = `
        <h1 class="title">บทที่ 4</h1>
        <h2 class="subtitle">ผลการวิเคราะห์ข้อมูล</h2>
        
        <p>การนำเสนอผลการวิเคราะห์ข้อมูลการศึกษาค้นคว้าเรื่อง</p>
        <input id="c4_topic_name" type="text" placeholder="ระบุชื่อเรื่อง...">

        <div class="form-group">
            <label>👥 ตอนที่ 1: ข้อมูลทั่วไป</label>
            <h4 style="margin-top:15px; color:#1e40af;">ตารางที่ 4.1 จำแนกตามเพศ</h4>
            ชาย (จำนวนคน): <input id="c4_t1_m_cnt" type="number"> ร้อยละ: <input id="c4_t1_m_pct" type="text"><br>
            หญิง (จำนวนคน): <input id="c4_t1_f_cnt" type="number"> ร้อยละ: <input id="c4_t1_f_pct" type="text"><br>
            รวม (จำนวนคน): <input id="c4_t1_tot_cnt" type="number"> ร้อยละ: <input id="c4_t1_tot_pct" type="text">
            
            <p style="margin-top:10px;">บรรยายผลตาราง 4.1:</p>
            ผู้ตอบแบบ ส่วนใหญ่เป็นเพศ <input id="c4_t1_max_gender" type="text"> 
            จำนวน <input id="c4_t1_max_cnt" type="number"> คน คิดเป็นร้อยละ <input id="c4_t1_max_pct" type="text">
        </div>

        <div class="form-group">
            <label>❤️ ตอนที่ 2: ผลประเมินความพึงพอใจ</label>
            ด้านที่โดดเด่นคือด้าน : <input id="c4_best_side" type="text"><br>
            ค่าเฉลี่ย (x) : <input id="c4_best_mean" type="text"><br>
            ส่วนเบี่ยงเบนมาตรฐาน (S.D.) : <input id="c4_best_sd" type="text"><br>
            อยู่ในระดับ : <input id="c4_best_level" type="text">
        </div>

        <div class="form-group">
            <label>📝 สรุปผลการศึกษาค้นคว้าประจำบท</label>
            <textarea id="c4_summary_text" rows="5"></textarea>
        </div>
    `;
    autoSave();
}

// ===== CHAPTER 5 =====
function chapter5() {
    document.getElementById("page").innerHTML = `
        <h1 class="title">บทที่ 5</h1>
        <h2 class="subtitle">สรุป อภิปรายผล และข้อเสนอแนะ</h2>
        
        <p>การศึกษาครั้งนี้เป็นการศึกษาเกี่ยวกับ</p>
        <input id="c5_study_about" type="text">

        <div class="form-group">
            <label>📈 สรุปผลการศึกษา</label>
            <textarea id="c5_summary" rows="5"></textarea>
        </div>

        <div class="form-group">
            <label>🗣️ อภิปรายผลการศึกษา</label>
            <textarea id="c5_discuss" rows="5"></textarea>
        </div>

        <div class="form-group">
            <label>💡 ข้อเสนอแนะ</label>
            <p>1.</p> <input id="c5_suggest1" type="text">
            <p>2.</p> <input id="c5_suggest2" type="text">
        </div>
    `;
    autoSave();
}

// ===== SYSTEM: AUTO SAVE & RESTORE =====
function autoSave() {
    const fields = document.querySelectorAll("input, textarea");
    fields.forEach(field => {
        const value = localStorage.getItem(field.id);
        if (value !== null) {
            field.value = value;
        }
        field.oninput = () => {
            localStorage.setItem(field.id, field.value);
        };
    });
}

// ===== SYSTEM: EXPORT TO WORD =====
function exportToWord() {
    const getVal = (id) => localStorage.getItem(id) || "......................................";

    const contentHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
        <meta charset='utf-8'>
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Sarabun&display=swap');
            body { font-family: 'TH Sarabun PSK', 'Sarabun', sans-serif; font-size: 16pt; line-height: 1.5; color: black; }
            h1 { text-align: center; font-size: 20pt; font-weight: bold; margin-top: 20px; }
            h2 { text-align: center; font-size: 18pt; font-weight: bold; margin-bottom: 20px; }
            h3 { font-size: 16pt; font-weight: bold; margin-top: 15px; }
            .indent { text-indent: 1.5cm; }
            .page-break { page-break-before: always; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; }
            th, td { border: 1px solid black; padding: 8px; text-align: center; }
        </style>
    </head>
    <body>

        <h1>บทที่ 1</h1>
        <h2>บทนำ</h2>
        <h3>ที่มาและความสำคัญ</h3>
        <p class="indent">${getVal('background').replace(/\n/g, '<br>')}</p>
        
        <h3>วัตถุประสงค์ของการศึกษาค้นคว้า</h3>
        <p>1. ${getVal('objective1')}</p>
        <p>2. ${getVal('objective2')}</p>
        
        <h3>สมมุติฐาน</h3>
        <p class="indent">${getVal('hypothesis')}</p>
        
        <h3>ขอบเขตของการศึกษาค้นคว้า</h3>
        <p class="bold">ขอบเขตด้านเนื้อหา</p>
        <p>เพื่อศึกษา ${getVal('scope_content')}</p>
        
        <p class="bold">ขอบเขตด้านประชากรและกลุ่มตัวอย่าง</p>
        <p>ประชากรได้แก่ ${getVal('population')} จำนวน ${getVal('populationCount')} คน</p>
        <p>กลุ่มตัวอย่าง ได้แก่ ${getVal('sample')} จำนวน ${getVal('sampleCount')} คน จากการเปิดตารางเครจซี่และมอร์แกน คัดเลือกโดยวิธีแบ่งชั้นดังนี้</p>
        <p class="indent">(1) ชั้นมัธยมศึกษาปีที่ ${getVal('class_tier1')} จำนวน ${getVal('class_count1')} คน</p>
        <p class="indent">(2) ชั้นมัธยมศึกษาปีที่ ${getVal('class_tier2')} จำนวน ${getVal('class_count2')} คน</p>
        <p class="indent">(3) ชั้นมัธยมศึกษาปีที่ ${getVal('class_tier3')} จำนวน ${getVal('class_count3')} คน</p>
        <p>รวมทั้งสิ้น ${getVal('total_sample')} คน</p>

        <h3>เครื่องมือที่ใช้ในการวิจัย</h3>
        <p>ใช้แบบทดสอบ ${getVal('tools_research')} โดยใช้เกณฑ์ประเมิน รูบริค สกอร์ (Rubric Scoring) ระดับ 1 - 5</p>

        <h3>การวิเคราะห์ข้อมูล</h3>
        <p>การวิเคราะห์ข้อมูลจากแบบตรวจสอบรายการ (Checklist) ใช้ในการ ${getVal('data_analysis_detail')} วิเคราะห์คุณภาพและปริมาณ</p>

        <h3>ตัวแปรที่ใช้ในการศึกษาค้นคว้า</h3>
        <p>ตัวแปรต้น : ${getVal('independent_var')}</p>
        <p>ตัวแปรตาม : ${getVal('dependent_var')}</p>
        <p>ตัวแปรควบคุม : ${getVal('control_var')}</p>

        <h3>ประโยชน์ที่คาดว่าจะได้รับ</h3>
        <p>1. ${getVal('benefit1')}</p>
        <p>2. ${getVal('benefit2')}</p>
        <p>3. ${getVal('benefit3')}</p>
        <p>4. ${getVal('benefit4')}</p>
        <p>5. ${getVal('benefit5')}</p>

        <h3>นิยามศัพท์เฉพาะ</h3>
        <p class="indent">${getVal('definitions')}</p>

        <div class="page-break"></div>
        <h1>บทที่ 2</h1>
        <h2>เอกสารและงานวิจัยที่เกี่ยวข้อง</h2>
        <p>ในการศึกษาเอกสารและงานวิจัยที่เกี่ยวข้องกับการศึกษา ${getVal('c2_topic_name')} ลำดับเนื้อหาดังนี้:</p>
        <p class="bold">1. ${getVal('c2_h1')}</p>
        <p class="indent">1.1 ${getVal('c2_h1_1')}</p>
        <p class="indent">1.2 ${getVal('c2_h1_2')}</p>
        <p class="indent">1.3 ${getVal('c2_h1_3')}</p>
        <p class="bold">5. เอกสารงานวิจัยที่เกี่ยวข้อง</p>
        <p class="indent">5.1 ${getVal('c2_h5_1')}</p>
        <p class="indent">5.2 ${getVal('c2_h5_2')}</p>
        <p class="indent">5.3 ${getVal('c2_h5_3')}</p>

    </body>
    </html>
    `;

    const blob = new Blob(['\ufeff' + contentHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `รายงาน_IS_5บท_${getVal('topic')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// สั่งทำงานโหลดบทนำทันทีเมื่อเบราว์เซอร์พร้อม
window.addEventListener("DOMContentLoaded", () => {
    chapter1();
});