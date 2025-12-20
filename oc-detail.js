// oc-detail.js - OC详情页功能
document.addEventListener('DOMContentLoaded', function() {
    
    // 从URL获取要显示的OC ID
    function getOCIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const ocId = urlParams.get('oc');
        return ocId ? parseInt(ocId) : 1; // 默认为第一个OC
    }
    
    // 加载并显示OC详情
    function loadOCDetail() {
        const ocId = getOCIdFromURL();
        const ocData = ocDatabase[ocId];
        
        if (!ocData) {
            showError('找不到该角色的资料');
            return;
        }
        
        // 更新页面标题
        document.title = `${ocData.name} - OC详细资料 | 我的个人主页`;
        
        // 构建详情页面HTML
        const container = document.getElementById('oc-detail-container');
        container.innerHTML = `
            <div class="oc-detail">
                <!-- 顶部横幅 -->
                <div class="oc-detail-header">
                    <h1>${ocData.name}</h1>
                    <p class="oc-subtitle">${ocData.title}</p>
                    <div class="oc-tags">
                        ${ocData.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
                
                <div class="oc-detail-content">
                    <!-- 左侧：图片展示区 -->
                    <div class="oc-gallery">
                        <div class="oc-main-image">
                            <img src="${ocData.images[0] || 'images/default-oc.jpg'}" 
                                 alt="${ocData.name}" 
                                 id="main-oc-image">
                        </div>
                        <div class="oc-thumbnails">
                            ${ocData.images.map((img, index) => `
                                <img src="${img}" 
                                     alt="${ocData.name} - 图片${index + 1}"
                                     class="thumbnail ${index === 0 ? 'active' : ''}"
                                     onclick="changeMainImage('${img}', this)">
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- 右侧：详细信息区 -->
                    <div class="oc-info">
                        <!-- 基础信息卡片 -->
                        <div class="info-card">
                            <h2><i class="icon">📋</i> 基础信息</h2>
                            <div class="info-grid">
                                ${Object.entries(ocData.details).map(([key, value]) => `
                                    <div class="info-item">
                                        <strong>${getChineseLabel(key)}:</strong>
                                        <span>${value}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <!-- 详细描述 -->
                        <div class="info-card">
                            <h2><i class="icon">📖</i> 详细介绍</h2>
                            <div class="oc-description-full">
                                <p>${ocData.description}</p>
                                ${ocData.fullStory}
                            </div>
                        </div>
                        
                        <!-- 导航按钮 -->
                        <div class="oc-navigation">
                            ${ocId > 1 ? 
                                `<a href="oc-detail.html?oc=${ocId - 1}" class="btn btn-prev">← 上一个角色</a>` : 
                                ''
                            }
                            <a href="oc-showcase.html" class="btn btn-back">返回OC列表</a>
                            ${ocDatabase[ocId + 1] ? 
                                `<a href="oc-detail.html?oc=${ocId + 1}" class="btn btn-next">下一个角色 →</a>` : 
                                ''
                            }
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // 辅助函数：将英文key转换为中文标签
    function getChineseLabel(key) {
        const labels = {
            age: "年龄",
            height: "身高",
            birthday: "生日",
            race: "种族",
            birthplace: "出生地",
            weapon: "武器",
            likes: "喜欢",
            dislikes: "讨厌"
        };
        return labels[key] || key;
    }
    
    // 显示错误信息
    function showError(message) {
        const container = document.getElementById('oc-detail-container');
        container.innerHTML = `
            <div class="error-message">
                <h2>加载失败</h2>
                <p>${message}</p>
                <a href="oc-showcase.html" class="btn btn-primary">返回OC列表</a>
            </div>
        `;
    }
    
    // 初始化页面
    loadOCDetail();
});

// 切换主图片的函数（需要全局可访问）
function changeMainImage(src, thumbnail) {
    // 更新主图片
    document.getElementById('main-oc-image').src = src;
    
    // 更新缩略图激活状态
    document.querySelectorAll('.thumbnail').forEach(t => {
        t.classList.remove('active');
    });
    thumbnail.classList.add('active');
}