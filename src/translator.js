const https = require('https');

/**
 * 翻译服务类
 * 支持多种翻译API，默认使用免费的翻译接口
 */
class TranslatorService {
  constructor(config = {}) {
    this.apiType = config.apiType || 'youdao'; // 'youdao', 'baidu', 'google'
    this.apiKey = config.apiKey || '';
    this.apiSecret = config.apiSecret || '';
  }

  /**
   * 检测文本是否为中文
   * @param {string} text
   * @returns {boolean}
   */
  isChinese(text) {
    return /[\u4e00-\u9fa5]/.test(text);
  }

  /**
   * 翻译文本
   * @param {string} text
   * @returns {Promise<string>}
   */
  async translate(text) {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return '';
    }

    // 检测语言方向
    const isCN = this.isChinese(trimmedText);

    try {
      if (this.apiType === 'youdao' && this.apiKey && this.apiSecret) {
        return await this.translateWithYoudao(trimmedText, isCN);
      } else {
        // 使用免费的翻译接口
        return await this.translateWithFree(trimmedText, isCN);
      }
    } catch (error) {
      console.error('翻译失败:', error);
      return trimmedText;
    }
  }

  /**
   * 使用免费翻译接口（简单实现）
   * 注意：这是一个简化版本，生产环境应使用正式的翻译API
   */
  async translateWithFree(text, isChinese) {
    // 这里使用一个简单的在线翻译API
    // 实际使用时建议替换为更可靠的API服务
    const from = isChinese ? 'zh' : 'en';
    const to = isChinese ? 'en' : 'zh';

    return new Promise((resolve, reject) => {
      const encodedText = encodeURIComponent(text);
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodedText}`;

      https.get(url, (res) => {
        let data = '';

        res.on('data', (chunk) => {
          data += chunk;
        });

        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            if (parsed && parsed[0] && parsed[0][0] && parsed[0][0][0]) {
              resolve(parsed[0][0][0]);
            } else {
              reject(new Error('翻译结果格式错误'));
            }
          } catch (error) {
            reject(error);
          }
        });
      }).on('error', (error) => {
        reject(error);
      });
    });
  }

  /**
   * 使用有道翻译API
   * 需要配置 apiKey 和 apiSecret
   */
  async translateWithYoudao(text, isChinese) {
    const crypto = require('crypto');

    const appKey = this.apiKey;
    const appSecret = this.apiSecret;
    const salt = Date.now().toString();
    const from = isChinese ? 'zh-CHS' : 'en';
    const to = isChinese ? 'en' : 'zh-CHS';

    // 生成签名
    const sign = crypto
      .createHash('md5')
      .update(appKey + text + salt + appSecret)
      .digest('hex');

    const url = 'https://openapi.youdao.com/api';
    const params = new URLSearchParams({
      q: text,
      from: from,
      to: to,
      appKey: appKey,
      salt: salt,
      sign: sign
    });

    return new Promise((resolve, reject) => {
      https.get(`${url}?${params.toString()}`, (res) => {
        let data = '';

        res.on('data', (chunk) => {
          data += chunk;
        });

        res.on('end', () => {
          try {
            const result = JSON.parse(data);
            if (result.errorCode === '0' && result.translation) {
              resolve(result.translation[0]);
            } else {
              reject(new Error(`翻译失败: ${result.errorCode}`));
            }
          } catch (error) {
            reject(error);
          }
        });
      }).on('error', (error) => {
        reject(error);
      });
    });
  }
}

module.exports = TranslatorService;
