/**
 * Google Gemini AI Service for Tarot Readings
 */

const GEMINI_API_KEY = 'AIzaSyASD9WGgsWAQdd0xYNgpwnOXiJiu1spX4g';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(prompt, temperature = 0.8, retries = 2) {
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            if (attempt > 0) await new Promise(r => setTimeout(r, 2000 * attempt));

            const res = await fetch(GEMINI_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature, maxOutputTokens: 2000 },
                }),
            });

            if (res.status === 429 && attempt < retries) continue;
            if (!res.ok) continue;

            const data = await res.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (text) return text;
        } catch (e) {
            console.error(`Gemini attempt ${attempt + 1} failed:`, e);
        }
    }
    return null;
}

/**
 * Validate user question
 */
export async function validateQuestion(question, topic) {
    // Local validation first — catch obvious bad patterns
    const localCheck = localValidateQuestion(question);
    if (!localCheck.valid) return localCheck;

    const prompt = `Bạn là trợ lý kiểm tra câu hỏi Tarot. Phân tích câu hỏi sau:
Chủ đề: ${topic}
Câu hỏi: "${question}"

Câu hỏi Tarot tốt cần: rõ ràng, dạng mở (hỏi "như thế nào", "tôi nên làm gì"), không hỏi có/không, không quá mơ hồ.

Trả lời ĐÚNG format JSON (KHÔNG markdown, KHÔNG backticks):
{"valid": true/false, "message": "giải thích ngắn", "suggestion": "gợi ý câu hỏi tốt hơn nếu invalid, để trống nếu valid"}`;

    const result = await callGemini(prompt, 0.3, 1);
    if (!result) return localCheck; // Use local result, NOT auto-pass

    try {
        const cleaned = result.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleaned);
    } catch {
        return localCheck;
    }
}

function localValidateQuestion(q) {
    const lower = q.toLowerCase().trim();

    // Yes/No detection — simple string checks (regex \b breaks on Vietnamese Unicode)
    const yesNoPhrases = [
        'được không', 'phải không', 'hay không', 'đúng không',
        'chứ không', 'không hả', 'không hở',
    ];

    for (const phrase of yesNoPhrases) {
        if (lower.includes(phrase)) {
            return {
                valid: false,
                message: 'Câu hỏi dạng có/không không phù hợp với Tarot. Hãy đặt câu hỏi mở để nhận được thông điệp sâu sắc hơn.',
                suggestion: 'Tôi nên làm gì để cải thiện tình hình hiện tại?'
            };
        }
    }

    // "có X không" pattern
    if (/có\s+.+\s+không/.test(lower)) {
        return {
            valid: false,
            message: 'Câu hỏi dạng "có...không" không phù hợp. Hãy đổi thành câu hỏi mở.',
            suggestion: 'Tôi cần tập trung vào điều gì trong tình yêu lúc này?'
        };
    }

    // "liệu/sẽ ... không"
    if (/(liệu|sẽ|đã)\s+.+\s+(không|chưa)/.test(lower)) {
        return {
            valid: false,
            message: 'Câu hỏi này mang tính dự đoán có/không. Tarot phù hợp hơn với câu hỏi hướng dẫn.',
            suggestion: 'Tôi nên chuẩn bị gì cho giai đoạn sắp tới?'
        };
    }

    // Ends with "không" / "không?" / "chưa" / "chưa?" — strong yes/no indicator
    if (/\s(không|chưa)\s*[?.]?\s*$/.test(lower)) {
        return {
            valid: false,
            message: 'Câu hỏi kết thúc bằng "không/chưa" thường là dạng có/không. Hãy đổi thành câu hỏi mở.',
            suggestion: 'Tôi nên làm gì để phát triển mối quan hệ hiện tại?'
        };
    }

    // Too short
    if (lower.length < 10) {
        return {
            valid: false,
            message: 'Câu hỏi quá ngắn. Hãy diễn đạt rõ ràng hơn để nhận được bài đọc chính xác.',
            suggestion: 'Điều gì đang ảnh hưởng đến công việc của tôi lúc này?'
        };
    }

    // Too vague (just a few words, no verb)
    if (lower.split(/\s+/).length < 4) {
        return {
            valid: false,
            message: 'Câu hỏi còn mơ hồ. Hãy thêm chi tiết để Tarot có thể hướng dẫn bạn tốt hơn.',
            suggestion: 'Tôi cần làm gì để phát triển bản thân trong giai đoạn này?'
        };
    }

    return { valid: true, message: '', suggestion: '' };
}

/**
 * Generate Tarot reading — conversational style
 */
export async function generateTarotReading(cards, spreadType, question, topic, productName = '') {
    const positions = spreadType === 'timeline'
        ? ['Quá Khứ', 'Hiện Tại', 'Tương Lai']
        : ['Vấn Đề', 'Nguyên Nhân', 'Lời Khuyên'];

    const cardLabels = cards.map((card, i) =>
        `Vị trí ${i + 1} - ${positions[i]}: ${card.nameVi} (${card.name})`
    ).join('\n');

    let prompt;

    if (spreadType === 'timeline') {
        prompt = `Bạn là một Tarot Reader giàu kinh nghiệm, nói chuyện tự nhiên như đang trực tiếp trải bài cho người hỏi.

Người dùng đã rút 3 lá bài theo trải bài:
1. Quá Khứ
2. Hiện Tại
3. Tương Lai

Nhiệm vụ của bạn:
- Không giải thích từng lá bài theo kiểu từ điển.
- Hãy đọc bài như một câu chuyện, giống cách một tarot reader nói chuyện với khách.
- Kết nối ý nghĩa của 3 lá bài lại với nhau theo dòng thời gian.
- Giọng văn tự nhiên, nhẹ nhàng, trực giác, giống người thật đang suy ngẫm.
- Tránh format cứng kiểu "Ý nghĩa: ..."
- Có thể sử dụng các câu như:
  "Lá bài này khiến mình cảm thấy..."
  "Có vẻ như..."
  "Năng lượng ở đây cho thấy..."

Cấu trúc trả lời:

1. Tổng quan năng lượng trải bài (2-3 câu)
2. Diễn giải lá bài ở vị trí Quá Khứ (tự nhiên, ngắn gọn)
3. Liên kết sang Hiện Tại
4. Diễn giải Tương Lai
5. Kết thúc bằng một thông điệp tổng thể cho người hỏi

Chủ đề: ${topic}
Câu hỏi: "${question}"
${productName ? `Người hỏi đang kết nối qua viên đá "${productName}".` : ''}

Thông tin trải bài:
${cardLabels}

Hãy viết bằng tiếng Việt, như một tarot reader đang nói chuyện với người hỏi.
Không dùng bullet list. Không dùng định nghĩa từ điển. Không viết máy móc. Không dùng markdown (**, ##, -).
Khoảng 250-400 từ.`;
    } else {
        prompt = `Bạn là một Tarot Reader giàu kinh nghiệm, nói chuyện tự nhiên như đang trực tiếp trải bài cho người hỏi.

Người dùng đã rút 3 lá bài theo trải bài:
1. Vấn đề
2. Nguyên nhân
3. Lời khuyên

Nhiệm vụ của bạn:
- Không giải thích từng lá bài theo kiểu từ điển.
- Hãy đọc bài như một câu chuyện, giống cách một tarot reader nói chuyện với khách.
- Kết nối ý nghĩa của 3 lá bài lại với nhau.
- Giọng văn tự nhiên, nhẹ nhàng, trực giác, giống người thật đang suy ngẫm.
- Tránh format cứng kiểu "Ý nghĩa: ..."
- Có thể sử dụng các câu như:
  "Lá bài này khiến mình cảm thấy..."
  "Có vẻ như..."
  "Năng lượng ở đây cho thấy..."

Cấu trúc trả lời:

1. Tổng quan năng lượng trải bài (2-3 câu)
2. Diễn giải lá bài ở vị trí Vấn đề (tự nhiên, ngắn gọn)
3. Liên kết sang Nguyên nhân
4. Diễn giải Lời khuyên
5. Kết thúc bằng một thông điệp tổng thể cho người hỏi

Chủ đề: ${topic}
Câu hỏi: "${question}"
${productName ? `Người hỏi đang kết nối qua viên đá "${productName}".` : ''}

Thông tin trải bài:
${cardLabels}

Hãy viết bằng tiếng Việt, như một tarot reader đang nói chuyện với người hỏi.
Không dùng bullet list. Không dùng định nghĩa từ điển. Không viết máy móc. Không dùng markdown (**, ##, -).
Khoảng 250-400 từ.`;
    }

    const result = await callGemini(prompt, 0.85, 2);
    if (result) return result;

    // Fallback khi API không khả dụng
    return generateLocalReading(cards, positions, spreadType, question);
}

/**
 * Local fallback — giọng tự nhiên khi API fail
 */
function generateLocalReading(cards, positions, spreadType, question) {
    const insights = {
        'Kẻ Ngốc': 'một khởi đầu mới đầy hứng khởi, như thể bạn đang đứng trước một con đường chưa ai đi qua',
        'Pháp Sư': 'bạn đang nắm trong tay mọi công cụ cần thiết, chỉ cần đặt ý chí vào đúng chỗ',
        'Nữ Tư Tế': 'có những điều mà lý trí chưa nắm bắt được, nhưng trực giác đã biết từ lâu',
        'Nữ Hoàng': 'năng lượng nuôi dưỡng đang bao quanh, đây là lúc để chăm sóc và phát triển',
        'Hoàng Đế': 'cần sự kỷ luật và quyết đoán, đôi khi trật tự chính là điều giúp mọi thứ vào đúng vị trí',
        'Giáo Hoàng': 'có vẻ như bạn cần một người hướng dẫn, hoặc đôi khi chính truyền thống là nơi tìm thấy câu trả lời',
        'Người Yêu': 'đang có một lựa chọn quan trọng, và nó không chỉ là chọn đúng sai — mà là chọn điều phù hợp với trái tim',
        'Cỗ Xe': 'sức mạnh ý chí đang rất mạnh, bạn có thể tiến về phía trước nếu giữ vững phương hướng',
        'Sức Mạnh': 'đây không phải sức mạnh của cơ bắp, mà là sức mạnh của sự kiên nhẫn và lòng trắc ẩn',
        'Ẩn Sĩ': 'đôi khi lùi lại một bước để suy ngẫm lại quan trọng hơn việc cố gắng tiến tới',
        'Bánh Xe Vận Mệnh': 'mọi thứ đang xoay chuyển, và đây là lúc cần linh hoạt bởi cơ hội có thể đến bất ngờ',
        'Công Lý': 'sự thật sẽ được sáng tỏ, và mọi thứ sẽ được cân bằng lại theo cách công bằng nhất',
        'Người Treo Ngược': 'có lẽ bạn cần nhìn mọi thứ từ một góc hoàn toàn khác, buông bỏ thứ đang níu giữ',
        'Tử Thần': 'một chương cũ đang khép lại, nhưng đừng sợ — kết thúc luôn mở ra khởi đầu mới',
        'Điều Độ': 'sự cân bằng và kiên nhẫn là chìa khóa, đừng vội vàng mà hãy để mọi thứ chín muồi',
        'Ác Quỷ': 'có điều gì đó đang trói buộc bạn, có thể là thói quen hoặc suy nghĩ tiêu cực cần được nhận ra',
        'Tòa Tháp': 'sự thay đổi có thể đến đột ngột, nhưng đôi khi phá bỏ cái cũ là cách duy nhất để xây mới',
        'Ngôi Sao': 'hy vọng đang le lói, và bạn hoàn toàn có thể tin tưởng rằng mọi thứ sẽ tốt đẹp hơn',
        'Mặt Trăng': 'mọi thứ chưa rõ ràng lắm, đừng vội đưa ra quyết định khi còn nhiều điều mờ ảo',
        'Mặt Trời': 'năng lượng tích cực và tươi sáng, đây là giai đoạn đẹp để tận hưởng và phát triển',
        'Phán Xét': 'đây là lúc nhìn lại và đánh giá lại mọi thứ, để rút ra bài học và tiến lên',
        'Thế Giới': 'một chu kỳ đang hoàn thành trọn vẹn, bạn xứng đáng được ăn mừng thành tựu này',
    };

    const getInsight = (card) => insights[card.nameVi] || `${card.meaning.toLowerCase()}, và năng lượng này đang ảnh hưởng sâu sắc đến tình huống của bạn`;

    let reading = `Nhìn tổng thể trải bài này, mình cảm nhận được một câu chuyện khá rõ ràng đang hiện ra từ 3 lá bài bạn rút.\n\n`;

    if (spreadType === 'timeline') {
        reading += `Ở vị trí Quá Khứ, ${cards[0].nameVi} xuất hiện — ${getInsight(cards[0])}. Lá bài này cho thấy nền tảng của câu chuyện bắt đầu từ đâu.\n\n`;
        reading += `Chuyển sang Hiện Tại, ${cards[1].nameVi} cho thấy ${getInsight(cards[1])}. Đây là năng lượng mà bạn đang đối mặt ngay lúc này.\n\n`;
        reading += `Và ở Tương Lai, ${cards[2].nameVi} mang đến thông điệp rằng ${getInsight(cards[2])}.\n\n`;
        reading += `Nhìn lại cả ba lá, mình thấy rằng quá khứ đã đặt nền, hiện tại đang thử thách, nhưng tương lai hứa hẹn sự chuyển mình. Hãy tin vào hành trình của bạn và đừng ngại bước tiếp nhé.`;
    } else {
        reading += `Lá bài ở vị trí Vấn đề là ${cards[0].nameVi}. Có vẻ như ${getInsight(cards[0])}. Đây chính là điều đang chiếm lấy tâm trí bạn.\n\n`;
        reading += `Khi nhìn sang Nguyên nhân, ${cards[1].nameVi} xuất hiện và mình cảm thấy ${getInsight(cards[1])}. Có lẽ đây là gốc rễ mà bạn chưa nhận ra hoặc đang cố tránh né.\n\n`;
        reading += `Và lá Lời khuyên — ${cards[2].nameVi} — nhẹ nhàng nhắc rằng ${getInsight(cards[2])}.\n\n`;
        reading += `Kết nối lại cả ba lá, thông điệp khá rõ: khi bạn nhìn thẳng vào vấn đề, hiểu được nguyên nhân sâu xa, thì lời khuyên sẽ tự nhiên hiện ra. Hãy tin vào trực giác và hành động theo những gì trái tim mách bảo.`;
    }

    return reading;
}
