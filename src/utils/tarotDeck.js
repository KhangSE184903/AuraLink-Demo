/**
 * Complete 78-card Rider-Waite Tarot Deck
 * Images from Wikimedia Commons Special:FilePath (auto-resolves, always works)
 */

const W = (name) => `https://commons.wikimedia.org/wiki/Special:FilePath/${name}?width=300`;

// 22 Major Arcana
const majorArcana = [
    { id: 0, name: 'The Fool', nameVi: 'Kẻ Ngốc', img: W('RWS_Tarot_00_Fool.jpg'), meaning: 'Khởi đầu mới, tự do, phiêu lưu' },
    { id: 1, name: 'The Magician', nameVi: 'Pháp Sư', img: W('RWS_Tarot_01_Magician.jpg'), meaning: 'Sáng tạo, ý chí, kỹ năng' },
    { id: 2, name: 'The High Priestess', nameVi: 'Nữ Tư Tế', img: W('RWS_Tarot_02_High_Priestess.jpg'), meaning: 'Trực giác, bí ẩn, nội tâm' },
    { id: 3, name: 'The Empress', nameVi: 'Nữ Hoàng', img: W('RWS_Tarot_03_Empress.jpg'), meaning: 'Phong phú, thiên nhiên, mẫu tính' },
    { id: 4, name: 'The Emperor', nameVi: 'Hoàng Đế', img: W('RWS_Tarot_04_Emperor.jpg'), meaning: 'Quyền lực, ổn định, lãnh đạo' },
    { id: 5, name: 'The Hierophant', nameVi: 'Giáo Hoàng', img: W('RWS_Tarot_05_Hierophant.jpg'), meaning: 'Truyền thống, tâm linh, tri thức' },
    { id: 6, name: 'The Lovers', nameVi: 'Người Yêu', img: W('RWS_Tarot_06_Lovers.jpg'), meaning: 'Tình yêu, hòa hợp, lựa chọn' },
    { id: 7, name: 'The Chariot', nameVi: 'Cỗ Xe', img: W('RWS_Tarot_07_Chariot.jpg'), meaning: 'Chiến thắng, quyết tâm, kiểm soát' },
    { id: 8, name: 'Strength', nameVi: 'Sức Mạnh', img: W('RWS_Tarot_08_Strength.jpg'), meaning: 'Can đảm, kiên nhẫn, nội lực' },
    { id: 9, name: 'The Hermit', nameVi: 'Ẩn Sĩ', img: W('RWS_Tarot_09_Hermit.jpg'), meaning: 'Suy ngẫm, tìm kiếm, cô đơn trí tuệ' },
    { id: 10, name: 'Wheel of Fortune', nameVi: 'Bánh Xe Vận Mệnh', img: W('RWS_Tarot_10_Wheel_of_Fortune.jpg'), meaning: 'Vận may, chu kỳ, thay đổi' },
    { id: 11, name: 'Justice', nameVi: 'Công Lý', img: W('RWS_Tarot_11_Justice.jpg'), meaning: 'Công bằng, sự thật, nhân quả' },
    { id: 12, name: 'The Hanged Man', nameVi: 'Người Treo Ngược', img: W('RWS_Tarot_12_Hanged_Man.jpg'), meaning: 'Hy sinh, buông bỏ, góc nhìn mới' },
    { id: 13, name: 'Death', nameVi: 'Tử Thần', img: W('RWS_Tarot_13_Death.jpg'), meaning: 'Kết thúc, chuyển đổi, tái sinh' },
    { id: 14, name: 'Temperance', nameVi: 'Điều Độ', img: W('RWS_Tarot_14_Temperance.jpg'), meaning: 'Cân bằng, kiên nhẫn, hài hòa' },
    { id: 15, name: 'The Devil', nameVi: 'Ác Quỷ', img: W('RWS_Tarot_15_Devil.jpg'), meaning: 'Cám dỗ, ràng buộc, bóng tối' },
    { id: 16, name: 'The Tower', nameVi: 'Tòa Tháp', img: W('RWS_Tarot_16_Tower.jpg'), meaning: 'Sụp đổ, giác ngộ đột ngột, giải phóng' },
    { id: 17, name: 'The Star', nameVi: 'Ngôi Sao', img: W('RWS_Tarot_17_Star.jpg'), meaning: 'Hy vọng, cảm hứng, thanh thản' },
    { id: 18, name: 'The Moon', nameVi: 'Mặt Trăng', img: W('RWS_Tarot_18_Moon.jpg'), meaning: 'Ảo tưởng, lo sợ, tiềm thức' },
    { id: 19, name: 'The Sun', nameVi: 'Mặt Trời', img: W('RWS_Tarot_19_Sun.jpg'), meaning: 'Niềm vui, thành công, sức sống' },
    { id: 20, name: 'Judgement', nameVi: 'Phán Xét', img: W('RWS_Tarot_20_Judgement.jpg'), meaning: 'Phục sinh, phán xét, giác ngộ' },
    { id: 21, name: 'The World', nameVi: 'Thế Giới', img: W('RWS_Tarot_21_World.jpg'), meaning: 'Hoàn thành, trọn vẹn, thành tựu' },
];

// Minor Arcana — Wikimedia naming: Wands01..14, Cups01..14, Swords01..14, Pents01..14
const suits = [
    { name: 'Wands', nameVi: 'Gậy', wikiPrefix: 'Wands', element: 'Hỏa' },
    { name: 'Cups', nameVi: 'Cốc', wikiPrefix: 'Cups', element: 'Thủy' },
    { name: 'Swords', nameVi: 'Kiếm', wikiPrefix: 'Swords', element: 'Khí' },
    { name: 'Pentacles', nameVi: 'Tiền', wikiPrefix: 'Pents', element: 'Địa' },
];

const ranks = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];
const ranksVi = ['Át', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Thị Vệ', 'Kỵ Sĩ', 'Nữ Hoàng', 'Vua'];
const wikiNums = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14'];

const minorMeanings = {
    Wands: ['Sáng tạo, cảm hứng mới', 'Kế hoạch, tầm nhìn xa', 'Mở rộng, phát triển', 'Ổn định, kỷ niệm', 'Xung đột, cạnh tranh', 'Chiến thắng, vinh quang', 'Bảo vệ lập trường', 'Hành động nhanh, tin tức', 'Kiên trì, sức bền', 'Gánh nặng, trách nhiệm', 'Khám phá, nhiệt huyết', 'Dũng cảm, đam mê', 'Quyến rũ, tự tin', 'Lãnh đạo, tầm nhìn'],
    Cups: ['Tình yêu mới, trực giác', 'Kết nối, đối tác', 'Kỷ niệm, tình bạn', 'Buồn chán, thờ ơ', 'Mất mát, tiếc nuối', 'Hoài niệm, ký ức', 'Ảo tưởng, lựa chọn', 'Từ bỏ, tìm kiếm', 'Hài lòng, ước nguyện', 'Hạnh phúc gia đình', 'Lãng mạn, mơ mộng', 'Quyến rũ, lôi cuốn', 'Trực giác, lòng trắc ẩn', 'Khôn ngoan, cảm xúc'],
    Swords: ['Sự thật, rõ ràng', 'Bế tắc, quyết định khó', 'Đau buồn, chia ly', 'Nghỉ ngơi, hồi phục', 'Xung đột, thất bại', 'Chuyển tiếp, thay đổi', 'Lừa dối, chiến lược', 'Bị ràng buộc, bất lực', 'Lo lắng, ác mộng', 'Kết thúc, chuyển giao', 'Tò mò, thám hiểm', 'Quyết đoán, nhanh nhẹn', 'Độc lập, sự thật', 'Trí tuệ, công minh'],
    Pentacles: ['Cơ hội tài chính', 'Cân bằng, linh hoạt', 'Kỹ năng, hợp tác', 'An toàn, bảo thủ', 'Khó khăn tài chính', 'Hào phóng, chia sẻ', 'Kiên nhẫn, đầu tư', 'Chăm chỉ, học hỏi', 'Độc lập, xa xỉ', 'Thừa kế, gia đình', 'Cần cù, học hỏi', 'Kiên trì, thực tế', 'Thịnh vượng, an nhàn', 'Giàu có, thành đạt'],
};

// Generate Minor Arcana with correct Wikimedia URLs
const minorArcana = [];
let minorId = 22;
suits.forEach(suit => {
    ranks.forEach((rank, idx) => {
        minorArcana.push({
            id: minorId++,
            name: `${rank} of ${suit.name}`,
            nameVi: `${ranksVi[idx]} ${suit.nameVi}`,
            img: W(`${suit.wikiPrefix}${wikiNums[idx]}.jpg`),
            suit: suit.name,
            suitVi: suit.nameVi,
            element: suit.element,
            meaning: minorMeanings[suit.name][idx],
        });
    });
});

// Full 78-card deck
export const tarotDeck = [...majorArcana, ...minorArcana];

/**
 * Draw N random cards from the deck (no duplicates)
 */
export function drawCards(count = 3) {
    const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

/**
 * Get a spread of N face-down cards for user to pick from
 */
export function getSpread(count = 12) {
    const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
