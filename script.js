// 词汇数据配置
// posX 和 posY 对应图片在大图中的网格坐标 (0-5 列, 0-1 行)
const vocabulary = [
    { id: 1,  word: "científico/a",        posX: 0, posY: 0 },
    { id: 2,  word: "cocinero/a",          posX: 1, posY: 0 },
    { id: 3,  word: "estudiante",          posX: 2, posY: 0 },
    { id: 4,  word: "diseñador/a de moda", posX: 3, posY: 0 },
    { id: 5,  word: "periodista",          posX: 0, posY: 1 },
    { id: 6,  word: "profesor/a",          posX: 1, posY: 1 },
    { id: 7,  word: "traductor/a",         posX: 2, posY: 1 },
    { id: 8,  word: "enfermero/a",         posX: 3, posY: 1 },
    { id: 9,  word: "camarero/a",          posX: 0, posY: 2 },
    { id: 10, word: "secretario/a",           posX: 1, posY: 2 },
    { id: 11, word: "deportista",          posX: 2, posY: 2 },
    { id: 12, word: "comercial",           posX: 3, posY: 2 }
];

const gridContainer = document.getElementById('cardGrid');

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    renderCards(vocabulary);
});

/**
 * 渲染卡片函数
 * @param {Array} cards - 包含词汇对象的数组
 */
function renderCards(cards) {
    gridContainer.innerHTML = ''; // 清空容器

    cards.forEach(item => {
        // 创建卡片结构
        const card = document.createElement('div');
        card.className = 'card-container';
        
        // 计算背景图位置百分比
        // 6列，X轴步长为 100% / (4-1) = 34%
        // 2行，Y轴步长为 100% / (3-1) = 50%
        const bgX = item.posX * 34; 
        const bgY = item.posY * 50;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <div class="card-image" style="background-position: ${bgX}% ${bgY}%;"></div>
                </div>
                <div class="card-back">
                    <span>${item.word}</span>
                </div>
            </div>
        `;

        // 添加点击翻转事件
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
        });

        gridContainer.appendChild(card);
    });
}

/**
 * 随机打乱卡片顺序 (Fisher-Yates 算法)
 */
function shuffleCards() {
    // 复制数组以免修改原数组
    const shuffled = [...vocabulary];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    renderCards(shuffled);
}

/**
 * 重置所有卡片到正面
 */
function resetCards() {
    const cards = document.querySelectorAll('.card-container');
    cards.forEach(card => {
        card.classList.remove('is-flipped');
    });
}