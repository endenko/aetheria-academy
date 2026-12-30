export type ElementCategory =
  | "nonmetal"
  | "noble-gas"
  | "alkali-metal"
  | "alkaline-earth"
  | "metalloid"
  | "halogen"
  | "post-transition"
  | "transition-metal"
  | "lanthanide"
  | "actinide";

export type MatterState = "solid" | "liquid" | "gas";

export interface ChemicalElement {
  number: number;
  symbol: string;
  nameVi: string;
  nameEn: string;
  atomicMass: number;
  period: number;
  group: number;
  category: ElementCategory;
  state: MatterState;
  electronegativity: number | null;
  atomicRadiusPm: number | null;
  discoveryYear: number | null;
  shells: number[];
  electronConfig: string;
  applicationsVi: string;
  isotopesSummaryVi: string;
}

// Compact tuple: [Z, symbol, nameVi, nameEn, mass, period, group, category, state, en, radius, year, apps]
type RawEl = [
  number, string, string, string, number, number, number,
  ElementCategory, MatterState, number | null, number | null, number | null, string
];

const RAW_ELEMENTS: RawEl[] = [
  [1,"H","Hydro","Hydrogen",1.008,1,1,"nonmetal","gas",2.20,53,1766,"Nhiên liệu sạch, tổng hợp amoniac, thành phần của nước."],
  [2,"He","Heli","Helium",4.0026,1,18,"noble-gas","gas",null,31,1868,"Làm lạnh siêu dẫn MRI, bơm khinh khí cầu an toàn."],
  [3,"Li","Liti","Lithium",6.94,2,1,"alkali-metal","solid",0.98,167,1817,"Pin sạc lithium-ion, hợp kim siêu nhẹ hàng không."],
  [4,"Be","Beri","Beryllium",9.0122,2,2,"alkaline-earth","solid",1.57,112,1798,"Cửa sổ tia X, hợp kim đồng-beri không phát tia lửa."],
  [5,"Bo" === "Bo" ? "B" : "B","Bo","Boron",10.81,2,13,"metalloid","solid",2.04,87,1808,"Thủy tinh chịu nhiệt borosilicate, chất bán dẫn."],
  [6,"C","Cacbon","Carbon",12.011,2,14,"nonmetal","solid",2.55,67,-3750,"Nền tảng mọi hợp chất hữu cơ, kim cương, than chì, sợi cacbon."],
  [7,"N","Nitơ","Nitrogen",14.007,2,15,"nonmetal","gas",3.04,56,1772,"Chiếm 78% không khí, sản xuất phân đạm, bảo quản lạnh."],
  [8,"O","Oxi","Oxygen",15.999,2,16,"nonmetal","gas",3.44,48,1774,"Duy trì sự hô hấp và sự cháy, chiếm ~21% khí quyển."],
  [9,"F","Flo","Fluorine",18.998,2,17,"halogen","gas",3.98,42,1886,"Hợp chất kem đánh răng chống sâu răng, lớp phủ Teflon."],
  [10,"Ne","Neon","Neon",20.180,2,18,"noble-gas","gas",null,38,1898,"Đèn quảng cáo phát sáng đỏ cam, laser heli-neon."],
  [11,"Na","Natri","Sodium",22.990,3,1,"alkali-metal","solid",0.93,190,1807,"Thành phần muối ăn NaCl, đèn hơi natri chiếu sáng."],
  [12,"Mg","Magie","Magnesium",24.305,3,2,"alkaline-earth","solid",1.31,145,1755,"Hợp kim nhẹ khung xe, diệp lục ở thực vật."],
  [13,"Al","Nhôm","Aluminium",26.982,3,13,"post-transition","solid",1.61,118,1825,"Vỏ máy bay, dây dẫn điện nhẹ, vật liệu xây dựng."],
  [14,"Si","Silic","Silicon",28.085,3,14,"metalloid","solid",1.90,111,1824,"Vi mạch bán dẫn máy tính, pin mặt trời, thủy tinh."],
  [15,"P","Photpho","Phosphorus",30.974,3,15,"nonmetal","solid",2.19,98,1669,"Thành phần DNA, ATP, phân lân nông nghiệp."],
  [16,"S","Lưu huỳnh","Sulfur",32.06,3,16,"nonmetal","solid",2.58,88,-2000,"Lưu hóa cao su, sản xuất axit sunfuric công nghiệp."],
  [17,"Cl","Clo","Chlorine",35.45,3,17,"halogen","gas",3.16,79,1774,"Khử trùng nước sinh hoạt, nhựa PVC, muối ăn."],
  [18,"Ar","Argon","Argon",39.948,3,18,"noble-gas","gas",null,71,1894,"Khí trơ bảo vệ mối hàn và bóng đèn sợi đốt."],
  [19,"K","Kali","Potassium",39.098,4,1,"alkali-metal","solid",0.82,243,1807,"Dẫn truyền xung thần kinh, phân kali cho cây trồng."],
  [20,"Ca","Canxi","Calcium",40.078,4,2,"alkaline-earth","solid",1.00,194,1808,"Cấu tạo xương và răng, xi măng, đá vôi."],
  [21,"Sc","Scandi","Scandium",44.956,4,3,"transition-metal","solid",1.36,184,1879,"Hợp kim nhôm-scandi siêu bền trong hàng không."],
  [22,"Ti","Titan","Titanium",47.867,4,4,"transition-metal","solid",1.54,176,1791,"Cấy ghép y sinh tương thích, thân tàu vũ trụ."],
  [23,"V","Vanadi","Vanadium",50.942,4,5,"transition-metal","solid",1.63,171,1801,"Thép hợp kim đàn hồi cao làm dụng cụ cơ khí."],
  [24,"Cr","Crom","Chromium",51.996,4,6,"transition-metal","solid",1.66,166,1797,"Thép không gỉ inox, lớp mạ chống ăn mòn sáng bóng."],
  [25,"Mn","Mangan","Manganese",54.938,4,7,"transition-metal","solid",1.55,161,1774,"Luyện thép chịu mài mòn, pin khô kiềm."],
  [26,"Fe","Sắt","Iron",55.845,4,8,"transition-metal","solid",1.83,156,-5000,"Chế tạo thép xây dựng, hemoglobin vận chuyển oxi trong máu."],
  [27,"Co","Coban","Cobalt",58.933,4,9,"transition-metal","solid",1.88,152,1735,"Nam châm chịu nhiệt, điện cực pin lithium, vitamin B12."],
  [28,"Ni","Niken","Nickel",58.693,4,10,"transition-metal","solid",1.91,149,1751,"Thép không gỉ, đồng xu, chất xúc tác hydro hóa."],
  [29,"Cu","Đồng","Copper",63.546,4,11,"transition-metal","solid",1.90,145,-9000,"Dây dẫn điện, bo mạch điện tử, hợp kim đồng thau."],
  [30,"Zn","Kẽm","Zinc",65.38,4,12,"transition-metal","solid",1.65,142,1000,"Mạ chống gỉ sắt thép, pin kẽm-cacbon, vi chất dinh dưỡng."],
  [31,"Ga","Gali","Gallium",69.723,4,13,"post-transition","solid",1.81,136,1875,"Đèn LED, bán dẫn GaAs tần số cao, nóng chảy ở 29.8 °C."],
  [32,"Ge","Gemani","Germanium",72.630,4,14,"metalloid","solid",2.01,125,1886,"Cáp quang, thấu kính hồng ngoại, linh kiện bán dẫn."],
  [33,"As","Asen","Arsenic",74.922,4,15,"metalloid","solid",2.18,114,1250,"Bán dẫn GaAs trong viễn thông (lưu ý độc tính cao)."],
  [34,"Se","Selen","Selenium",78.971,4,16,"nonmetal","solid",2.55,103,1817,"Tế bào quang điện, trống máy photocopy, chất chống oxi hóa."],
  [35,"Br","Brom","Bromine",79.904,4,17,"halogen","liquid",2.96,94,1826,"Phi kim duy nhất ở trạng thái lỏng ở nhiệt độ phòng."],
  [36,"Kr","Krypton","Krypton",83.798,4,18,"noble-gas","gas",3.00,88,1898,"Đèn flash nhiếp ảnh tốc độ cao, kính cách nhiệt."],
  [37,"Rb","Rubidi","Rubidium",85.468,5,1,"alkali-metal","solid",0.82,265,1861,"Đồng hồ nguyên tử chính xác cao, tế bào quang điện."],
  [38,"Sr","Stronti","Strontium",87.62,5,2,"alkaline-earth","solid",0.95,219,1790,"Tạo ngọn lửa đỏ thắm trong pháo hiệu an toàn, nam châm ferrite."],
  [39,"Y","Ytri","Yttrium",88.906,5,3,"transition-metal","solid",1.22,212,1794,"Laser YAG, đèn LED trắng, gốm siêu dẫn."],
  [40,"Zr","Ziriconi","Zirconium",91.224,5,4,"transition-metal","solid",1.33,206,1789,"Gốm zirconia nha khoa, vỏ thanh nhiên liệu lò phản ứng."],
  [41,"Nb","Niobi","Niobium",92.906,5,5,"transition-metal","solid",1.60,198,1801,"Nam châm siêu dẫn máy MRI và máy gia tốc hạt."],
  [42,"Mo","Molipden","Molybdenum",95.95,5,6,"transition-metal","solid",2.16,190,1781,"Thép siêu cứng chịu nhiệt độ cao, chất bôi trơn khô."],
  [43,"Tc","Tecneti","Technetium",98,5,7,"transition-metal","solid",1.90,183,1937,"Nguyên tố nhân tạo đầu tiên, dùng trong chẩn đoán y học hạt nhân."],
  [44,"Ru","Ruteni","Ruthenium",101.07,5,8,"transition-metal","solid",2.20,178,1844,"Xúc tác hóa học và lớp phủ tiếp điểm điện siêu bền."],
  [45,"Rh","Rodi","Rhodium",102.91,5,9,"transition-metal","solid",2.28,173,1803,"Bộ chuyển đổi xúc tác giảm khí thải ô tô, mạ trang sức."],
  [46,"Pd","Paladi","Palladium",106.42,5,10,"transition-metal","solid",2.20,169,1803,"Lọc khí hydro tinh khiết, xúc tác công nghiệp."],
  [47,"Ag","Bạc","Silver",107.87,5,11,"transition-metal","solid",1.93,165,-3000,"Kim loại dẫn điện và dẫn nhiệt tốt nhất, gương quang học."],
  [48,"Cd","Cadimi","Cadmium",112.41,5,12,"transition-metal","solid",1.69,161,1817,"Pin mặt trời CdTe, thanh điều khiển lò phản ứng."],
  [49,"In","Indi","Indium",114.82,5,13,"post-transition","solid",1.78,156,1863,"Màng dẫn điện trong suốt ITO trên màn hình cảm ứng."],
  [50,"Sn","Thiếc","Tin",118.71,5,14,"post-transition","solid",1.96,145,-3500,"Hợp kim hàn mạch điện tử, tráng hộp bảo quản thực phẩm."],
  [51,"Sb","Antimon","Antimony",121.76,5,15,"metalloid","solid",2.05,133,-3000,"Vật liệu chống cháy, hợp kim bản cực ắc quy."],
  [52,"Te","Telu","Tellurium",127.60,5,16,"metalloid","solid",2.10,123,1782,"Pin mặt trời màng mỏng, thiết bị làm lạnh nhiệt điện."],
  [53,"I","Iot","Iodine",126.90,5,17,"halogen","solid",2.66,115,1811,"Muối iot phòng bướu cổ, dung dịch sát khuẩn y tế."],
  [54,"Xe","Xenon","Xenon",131.29,5,18,"noble-gas","gas",2.60,108,1898,"Động cơ đẩy ion tàu vũ trụ, đèn chiếu cường độ cao."],
  [55,"Cs","Xesi","Cesium",132.91,6,1,"alkali-metal","solid",0.79,298,1860,"Định nghĩa chuẩn giây SI trong đồng hồ nguyên tử."],
  [56,"Ba","Bari","Barium",137.33,6,2,"alkaline-earth","solid",0.89,253,1808,"Chất cản quang chụp X-quang tiêu hóa (BaSO₄ không tan)."],
  [57,"La","Lantan","Lanthanum",138.91,6,3,"lanthanide","solid",1.10,195,1839,"Thấu kính máy ảnh chiết suất cao, pin NiMH xe hybrid."],
  [58,"Ce","Xeri","Cerium",140.12,6,3,"lanthanide","solid",1.12,185,1803,"Bột đánh bóng kính quang học, đá lửa bật lửa."],
  [59,"Pr","Prazeodim","Praseodymium",140.91,6,3,"lanthanide","solid",1.13,247,1885,"Kính bảo hộ thợ hàn lọc ánh sáng chói, nam châm mạnh."],
  [60,"Nd","Neodim","Neodymium",144.24,6,3,"lanthanide","solid",1.14,206,1885,"Nam châm vĩnh cửu mạnh nhất (NdFeB) trong loa và tua-bin gió."],
  [61,"Pm","Prometi","Promethium",145,6,3,"lanthanide","solid",1.13,205,1945,"Pin hạt nhân siêu nhỏ trong cảm biến vũ trụ."],
  [62,"Sm","Samari","Samarium",150.36,6,3,"lanthanide","solid",1.17,238,1879,"Nam châm SmCo chịu nhiệt độ rất cao."],
  [63,"Eu","Europi","Europium",151.96,6,3,"lanthanide","solid",1.20,231,1901,"Chất phát quang đỏ/xanh trong màn hình và mực chống giả."],
  [64,"Gd","Gadolini","Gadolinium",157.25,6,3,"lanthanide","solid",1.20,233,1880,"Chất tương phản chụp cộng hưởng từ MRI."],
  [65,"Tb","Tebi","Terbium",158.93,6,3,"lanthanide","solid",1.20,225,1843,"Chất phát quang màu xanh lục trong đèn huỳnh quang tiết kiệm."],
  [66,"Dy","Disprosi","Dysprosium",162.50,6,3,"lanthanide","solid",1.22,228,1886,"Ổn định từ tính nam châm động cơ xe điện ở nhiệt độ cao."],
  [67,"Ho","Honmi","Holmium",164.93,6,3,"lanthanide","solid",1.23,226,1878,"Laser y khoa phẫu thuật ít xâm lấn, từ trường cực mạnh."],
  [68,"Er","Eribi","Erbium",167.26,6,3,"lanthanide","solid",1.24,226,1843,"Bộ khuếch đại tín hiệu trong cáp quang xuyên đại dương."],
  [69,"Tm","Tuli","Thulium",168.93,6,3,"lanthanide","solid",1.25,222,1879,"Nguồn tia X di động dùng trong y tế dã chiến."],
  [70,"Yb","Ytecbi","Ytterbium",173.05,6,3,"lanthanide","solid",1.10,222,1878,"Đồng hồ mạng quang học siêu chính xác, laser sợi quang."],
  [71,"Lu","Luteti","Lutetium",174.97,6,3,"lanthanide","solid",1.27,217,1907,"Tinh thể đầu dò chụp cắt lớp PET trong y học."],
  [72,"Hf","Hafini","Hafnium",178.49,6,4,"transition-metal","solid",1.30,208,1923,"Lớp cách điện cổng transistor trong vi xử lý hiện đại."],
  [73,"Ta","Tantan","Tantalum",180.95,6,5,"transition-metal","solid",1.50,200,1802,"Tụ điện siêu nhỏ trong điện thoại thông minh, dụng cụ phẫu thuật."],
  [74,"W","Vonfram","Tungsten",183.84,6,6,"transition-metal","solid",2.36,193,1783,"Kim loại có nhiệt độ nóng chảy cao nhất (3422 °C), dây tóc đèn."],
  [75,"Re","Reni","Rhenium",186.21,6,7,"transition-metal","solid",1.90,188,1925,"Siêu hợp kim cánh tua-bin động cơ phản lực."],
  [76,"Os","Osimi","Osmium",190.23,6,8,"transition-metal","solid",2.20,185,1803,"Nguyên tố tự nhiên có khối lượng riêng lớn nhất (22.59 g/cm³)."],
  [77,"Ir","Iridi","Iridium",192.22,6,9,"transition-metal","solid",2.20,180,1803,"Cực chống ăn mòn, dấu vết địa chất ranh giới khủng long."],
  [78,"Pt","Platin","Platinum",195.08,6,10,"transition-metal","solid",2.28,177,1735,"Xúc tác pin nhiên liệu hydro, cảm biến nhiệt độ chính xác."],
  [79,"Au","Vàng","Gold",196.97,6,11,"transition-metal","solid",2.54,174,-6000,"Tiếp điểm điện tử không oxi hóa, phản xạ hồng ngoại kính phi hành gia."],
  [80,"Hg","Thủy ngân","Mercury",200.59,6,12,"transition-metal","liquid",2.00,171,-1500,"Kim loại duy nhất ở thể lỏng ở nhiệt độ phòng (cần quản lý an toàn)."],
  [81,"Tl","Tali","Thallium",204.38,6,13,"post-transition","solid",1.62,156,1861,"Cảm biến hồng ngoại và quang học chuyên dụng."],
  [82,"Pb","Chì","Lead",207.2,6,14,"post-transition","solid",2.33,154,-7000,"Tấm chắn bức xạ X-quang, bản cực ắc quy axit-chì."],
  [83,"Bi","Bitmut","Bismuth",208.98,6,15,"post-transition","solid",2.02,143,1753,"Tinh thể óng ánh cầu vồng, hợp kim thay thế chì an toàn hơn."],
  [84,"Po","Poloni","Polonium",209,6,16,"post-transition","solid",2.00,135,1898,"Nguyên tố phóng xạ do Marie và Pierre Curie phát hiện."],
  [85,"At","Astatin","Astatine",210,6,17,"halogen","solid",2.20,127,1940,"Nguyên tố tự nhiên hiếm nhất trên vỏ Trái Đất."],
  [86,"Rn","Radon","Radon",222,6,18,"noble-gas","gas",2.20,120,1900,"Khí hiếm phóng xạ tự nhiên sinh ra từ sự phân rã radi."],
  [87,"Fr","Franxi","Francium",223,7,1,"alkali-metal","solid",0.70,348,1939,"Kim loại kiềm phóng xạ cực hiếm, chu kỳ bán rã ~22 phút."],
  [88,"Ra","Radi","Radium",226,7,2,"alkaline-earth","solid",0.90,283,1898,"Phát hiện bởi Marie và Pierre Curie năm 1898, mở đầu ngành phóng xạ."],
  [89,"Ac","Actini","Actinium",227,7,3,"actinide","solid",1.10,195,1899,"Nguyên tố mở đầu họ Actini, nghiên cứu liệu pháp phóng xạ đích."],
  [90,"Th","Thori","Thorium",232.04,7,3,"actinide","solid",1.30,180,1829,"Nghiên cứu nhiên liệu hạt nhân thế hệ mới và thấu kính đặc biệt."],
  [91,"Pa","Protactini","Protactinium",231.04,7,3,"actinide","solid",1.50,180,1913,"Định tuổi trầm tích đại dương cổ đại."],
  [92,"U","Urani","Uranium",238.03,7,3,"actinide","solid",1.38,175,1789,"Nhiên liệu nhà máy điện hạt nhân hòa bình, định tuổi địa chất."],
  [93,"Np","Neptuni","Neptunium",237,7,3,"actinide","solid",1.36,175,1940,"Nguyên tố siêu urani đầu tiên được tổng hợp nhân tạo."],
  [94,"Pu","Plutoni","Plutonium",244,7,3,"actinide","solid",1.28,175,1940,"Nguồn nhiệt điện đồng vị phóng xạ (RTG) cho tàu Voyager và Curiosity."],
  [95,"Am","Amerixi","Americium",243,7,3,"actinide","solid",1.30,175,1944,"Cảm biến đầu báo khói ion hóa gia đình (lượng vi mô an toàn)."],
  [96,"Cm","Curi","Curium",247,7,3,"actinide","solid",1.30,176,1944,"Máy quang phổ phân tích đá trên xe tự hành Sao Hỏa."],
  [97,"Bk","Beckeli","Berkelium",247,7,3,"actinide","solid",1.30,null,1949,"Dùng làm bia tổng hợp các nguyên tố siêu nặng."],
  [98,"Cf","Califoni","Californium",251,7,3,"actinide","solid",1.30,null,1950,"Nguồn neutron khởi động lò phản ứng và kiểm tra vật liệu."],
  [99,"Es","Ensteni","Einsteinium",252,7,3,"actinide","solid",1.30,null,1952,"Đặt tên vinh danh Albert Einstein, phục vụ nghiên cứu hạt nhân."],
  [100,"Fm","Fecmi","Fermium",257,7,3,"actinide","solid",1.30,null,1952,"Đặt tên vinh danh Enrico Fermi."],
  [101,"Md","Mendelevi","Mendelevium",258,7,3,"actinide","solid",1.30,null,1955,"Đặt tên vinh danh Dmitri Mendeleev — cha đẻ bảng tuần hoàn."],
  [102,"No","Nobeli","Nobelium",259,7,3,"actinide","solid",1.30,null,1966,"Đặt tên vinh danh Alfred Nobel."],
  [103,"Lr","Lorenxi","Lawrencium",266,7,3,"actinide","solid",1.30,null,1961,"Nguyên tố cuối cùng của họ Actini."],
  [104,"Rf","Rơdơfodi","Rutherfordium",267,7,4,"transition-metal","solid",null,null,1969,"Nguyên tố siêu nặng đặt tên theo Ernest Rutherford."],
  [105,"Db","Dubni","Dubnium",268,7,5,"transition-metal","solid",null,null,1970,"Nghiên cứu cấu trúc hạt nhân siêu nặng."],
  [106,"Sg","Siboogi","Seaborgium",269,7,6,"transition-metal","solid",null,null,1974,"Đặt tên theo nhà hóa học Glenn T. Seaborg."],
  [107,"Bh","Bori","Bohrium",270,7,7,"transition-metal","solid",null,null,1981,"Đặt tên theo nhà vật lý Niels Bohr."],
  [108,"Hs","Hasi","Hassium",277,7,8,"transition-metal","solid",null,null,1984,"Nguyên tố siêu nặng tổng hợp trong máy gia tốc ion nặng."],
  [109,"Mt","Meitneri","Meitnerium",278,7,9,"transition-metal","solid",null,null,1982,"Đặt tên vinh danh nhà vật lý Lise Meitner."],
  [110,"Ds","Darmstadti","Darmstadtium",281,7,10,"transition-metal","solid",null,null,1994,"Tổng hợp tại viện GSI Darmstadt, Đức."],
  [111,"Rg","Rơngheni","Roentgenium",282,7,11,"transition-metal","solid",null,null,1994,"Đặt tên vinh danh Wilhelm Röntgen — người tìm ra tia X."],
  [112,"Cn","Copernixi","Copernicium",285,7,12,"transition-metal","solid",null,null,1996,"Đặt tên vinh danh nhà thiên văn Nicolaus Copernicus."],
  [113,"Nh","Nihoni","Nihonium",286,7,13,"post-transition","solid",null,null,2004,"Nguyên tố đầu tiên được phát hiện tại châu Á (RIKEN, Nhật Bản)."],
  [114,"Fl","Flerovi","Flerovium",289,7,14,"post-transition","solid",null,null,1999,"Nguyên tố siêu nặng gần 'đảo bền vững' lý thuyết."],
  [115,"Mc","Moscovi","Moscovium",290,7,15,"post-transition","solid",null,null,2003,"Nghiên cứu hóa học hiệu ứng tương đối tính."],
  [116,"Lv","Livermori","Livermorium",293,7,16,"post-transition","solid",null,null,2000,"Nguyên tố siêu nặng nhóm 16."],
  [117,"Ts","Tennessin","Tennessine",294,7,17,"halogen","solid",null,null,2010,"Nguyên tố nặng thứ hai trong bảng tuần hoàn."],
  [118,"Og","Oganesson","Oganesson",294,7,18,"noble-gas","solid",null,null,2002,"Nguyên tố nặng nhất hiện được IUPAC công nhận (Z = 118)."],
];

// Aufbau filling order for standard electron configuration & simplified shell counts
const SUBSHELLS: Array<[number, string, number]> = [
  [1, "1s", 2], [2, "2s", 2], [2, "2p", 6], [3, "3s", 2], [3, "3p", 6],
  [4, "4s", 2], [3, "3d", 10], [4, "4p", 6], [5, "5s", 2], [4, "4d", 10],
  [5, "5p", 6], [6, "6s", 2], [4, "4f", 14], [5, "5d", 10], [6, "6p", 6],
  [7, "7s", 2], [5, "5f", 14], [6, "6d", 10], [7, "7p", 6],
];

const SUPERSCRIPTS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
function toSuper(n: number): string {
  return String(n).split("").map((d) => SUPERSCRIPTS[Number(d)] ?? d).join("");
}

function buildShellsAndConfig(z: number): { shells: number[]; config: string } {
  let rem = z;
  const shellCounts = [0, 0, 0, 0, 0, 0, 0];
  const parts: string[] = [];
  for (const [n, label, cap] of SUBSHELLS) {
    if (rem <= 0) break;
    const take = Math.min(rem, cap);
    shellCounts[n - 1] += take;
    parts.push(`${label}${toSuper(take)}`);
    rem -= take;
  }
  while (shellCounts.length > 1 && shellCounts[shellCounts.length - 1] === 0) {
    shellCounts.pop();
  }
  return { shells: shellCounts, config: parts.join(" ") };
}

export const PERIODIC_ELEMENTS: ChemicalElement[] = RAW_ELEMENTS.map((row) => {
  const [number, symbol, nameVi, nameEn, atomicMass, period, group, category, state, electronegativity, atomicRadiusPm, discoveryYear, applicationsVi] = row;
  const { shells, config } = buildShellsAndConfig(number);
  const roundedMass = Math.round(atomicMass);
  return {
    number,
    symbol,
    nameVi,
    nameEn,
    atomicMass,
    period,
    group,
    category,
    state,
    electronegativity,
    atomicRadiusPm,
    discoveryYear,
    shells,
    electronConfig: config,
    applicationsVi,
    isotopesSummaryVi: `Đồng vị phổ biến nhất: ${symbol}-${roundedMass} (${number} proton, ~${Math.max(0, roundedMass - number)} neutron).`,
  };
});

export function getElementBySymbol(symbol: string): ChemicalElement | undefined {
  return PERIODIC_ELEMENTS.find((e) => e.symbol.toLowerCase() === symbol.toLowerCase());
}

export function getElementByNumber(z: number): ChemicalElement | undefined {
  return PERIODIC_ELEMENTS.find((e) => e.number === z);
}
