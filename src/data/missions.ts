import type { Mission } from "../types/mission";

export const missions: Mission[] = [
    {
        id: "ohm-law",
        title: "Cứu bóng đèn quá tải",
        knowledge: "Định luật Ohm",
        difficulty: "easy",
        experimentType: "ohm-law",
        grade: 11,
        scenario:
            "Bóng đèn trong phòng thí nghiệm có nguy cơ bị cháy vì dòng điện quá lớn. Hãy điều chỉnh hiệu điện thế và điện trở để đưa dòng điện về mức an toàn.",
        initialProblem:
            "Dòng điện trong mạch quá lớn làm bóng đèn sáng quá mạnh và có nguy cơ cháy.",
        correctFix:
            "Điều chỉnh hiệu điện thế và điện trở sao cho dòng điện nằm trong khoảng 0.45A đến 0.55A.",
        objective: "Đưa dòng điện về khoảng 0.45A đến 0.55A.",
        formula: "I = U / R",
        explanation:
            "Theo định luật Ohm, cường độ dòng điện tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở. Muốn giảm dòng điện, có thể giảm hiệu điện thế hoặc tăng điện trở.",
    },
    {
        id: "series-circuit",
        title: "Sửa mạch điện nối tiếp",
        knowledge: "Điện trở mắc nối tiếp",
        difficulty: "easy",
        experimentType: "series-circuit",
        grade: 11,
        scenario:
            "Bảng điều khiển bị quá tải vì tổng điện trở trong mạch quá nhỏ. Hãy bật thêm các điện trở nối tiếp để giảm dòng điện.",
        initialProblem:
            "Tổng điện trở của mạch quá nhỏ khiến dòng điện vượt mức an toàn.",
        correctFix:
            "Bật thêm các điện trở mắc nối tiếp hoặc giảm hiệu điện thế để làm dòng điện nhỏ hơn hoặc bằng 0.4A.",
        objective: "Làm dòng điện nhỏ hơn hoặc bằng 0.4A.",
        formula: "Rtđ = R1 + R2 + R3",
        explanation:
            "Trong mạch nối tiếp, điện trở tương đương bằng tổng các điện trở thành phần. Khi tổng điện trở tăng, dòng điện trong mạch giảm.",
    },
    {
        id: "capacitor",
        title: "Nạp tụ mở khóa cửa",
        knowledge: "Tụ điện",
        difficulty: "medium",
        experimentType: "capacitor",
        grade: 11,
        scenario:
            "Cửa phòng thí nghiệm bị khóa. Bộ mở khóa cần một tụ điện được nạp đủ điện tích nhưng không vượt quá điện áp an toàn.",
        initialProblem:
            "Tụ điện chưa được nạp đủ điện tích, hoặc hiệu điện thế có thể vượt mức an toàn.",
        correctFix:
            "Nạp tụ bằng cách chọn điện dung và hiệu điện thế phù hợp để Q đạt ít nhất 60 đơn vị, đồng thời giữ U không vượt quá 10V.",
        objective: "Nạp tụ đạt ít nhất 60 đơn vị điện tích, với U không vượt quá 10V.",
        formula: "Q = C × U",
        explanation:
            "Điện tích của tụ phụ thuộc vào điện dung và hiệu điện thế giữa hai bản tụ. Tăng C hoặc U đều làm Q tăng, nhưng U quá cao có thể gây mất an toàn.",
    },
    {
        id: "coulomb-force",
        title: "Ổn định hai điện tích",
        knowledge: "Lực điện Coulomb",
        difficulty: "medium",
        experimentType: "coulomb-force",
        grade: 11,
        scenario:
            "Hai điện tích đang gây nhiễu cảm biến. Hãy điều chỉnh độ lớn điện tích và khoảng cách để lực điện giảm về mức an toàn.",
        initialProblem:
            "Hai điện tích đặt quá gần nhau hoặc có độ lớn điện tích quá cao, làm lực điện vượt mức an toàn.",
        correctFix:
            "Tăng khoảng cách giữa hai điện tích hoặc giảm độ lớn điện tích để lực điện nhỏ hơn hoặc bằng 2.2 đơn vị mô phỏng.",
        objective: "Làm lực điện nhỏ hơn hoặc bằng 2.2 đơn vị mô phỏng.",
        formula: "F = k × |q1q2| / r²",
        explanation:
            "Lực điện Coulomb tăng khi độ lớn điện tích tăng và giảm rất nhanh khi khoảng cách tăng. Vì lực tỉ lệ nghịch với bình phương khoảng cách, kéo hai điện tích ra xa là cách giảm lực hiệu quả.",
    },
    {
        id: "motion",
        title: "Đưa robot đến công tắc",
        knowledge: "Chuyển động thẳng biến đổi đều",
        difficulty: "medium",
        experimentType: "motion",
        grade: 10,
        scenario:
            "Robot cứu hộ cần chạy đến đúng vị trí công tắc để khởi động lại hệ thống. Hãy điều chỉnh vận tốc đầu, gia tốc và thời gian.",
        initialProblem:
            "Robot chưa đến đúng vị trí công tắc: có thể dừng quá sớm hoặc chạy vượt quá mục tiêu.",
        correctFix:
            "Điều chỉnh vận tốc ban đầu, gia tốc và thời gian để quãng đường robot đi được gần mốc 70m với sai số không quá 5m.",
        objective: "Đưa robot đến gần mốc 70m với sai số không quá 5m.",
        formula: "s = v0t + 1/2at²",
        explanation:
            "Trong chuyển động thẳng biến đổi đều, quãng đường phụ thuộc vào vận tốc ban đầu, gia tốc và thời gian. Nếu robot đi chưa tới, cần tăng v0, a hoặc t. Nếu đi quá xa, cần giảm một trong các đại lượng đó.",
    },
    {
        id: "newton-second-law",
        title: "Đẩy vật cản khỏi lối thoát",
        knowledge: "Định luật II Newton",
        difficulty: "easy",
        experimentType: "newton-second-law",
        grade: 10,
        scenario:
            "Một vật cản đang chặn cửa thoát hiểm. Hãy chọn lực tác dụng và khối lượng để tạo gia tốc vừa đủ.",
        initialProblem: "Vật cản chưa được đẩy với gia tốc phù hợp: lực có thể quá yếu hoặc quá mạnh so với khối lượng.",
        correctFix:
            "Chọn lực tác dụng và khối lượng sao cho gia tốc nằm trong khoảng 1.8 đến 2.2 m/s².",
        objective: "Làm gia tốc nằm trong khoảng 1.8 đến 2.2 m/s².",
        formula: "a = F / m",
        explanation:
            "Theo định luật II Newton, gia tốc tỉ lệ thuận với lực tác dụng và tỉ lệ nghịch với khối lượng. Muốn tăng gia tốc, tăng lực hoặc giảm khối lượng.",
    },
];