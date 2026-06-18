/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 新设计风格配色方案（参考截图）
        // 主色：深绿色，用于按钮、强调、选中状态
        primary: {
          50: '#f0f7f2',
          100: '#e8f5ec',
          200: '#c8e6d0',
          300: '#a3d4b0',
          400: '#7bc08e',
          500: '#5a8f6e',  // 主色
          600: '#4a7a5c',
          700: '#3d6550',
          800: '#335244',
          900: '#2b443a',
        },
        // 背景色：温暖的米白色
        cream: {
          50: '#ffffff',
          100: '#faf9f6',  // 页面背景
          200: '#f5f4f1',
          300: '#ebeae7',
        },
        // 文字颜色
        text: {
          primary: '#333333',    // 主标题
          secondary: '#666666', // 正文
          tertiary: '#999999',  // 辅助文字
          quaternary: '#bbbbbb', // 最浅文字
        },
        // 边框颜色
        border: {
          light: '#e8e8e8',
          DEFAULT: '#e0e0e0',
          dark: '#d0d0d0',
        },
        // 状态色
        status: {
          paid: '#ff6b6b',    // 付费标签
          free: '#5a8f6e',    // 无偿标签
          points: '#ffa94d',  // 积分标签
        }
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Microsoft YaHei"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        '2xl': ['24px', { lineHeight: '1.4' }],    // 大标题
        'xl': ['20px', { lineHeight: '1.4' }],      // 中标题
        'lg': ['18px', { lineHeight: '1.5' }],      // 小标题
        'base': ['16px', { lineHeight: '1.6' }],    // 正文
        'sm': ['14px', { lineHeight: '1.5' }],      // 小字
        'xs': ['12px', { lineHeight: '1.4' }],      // 辅助文字
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '8px',
        'lg': '12px',       // 卡片圆角
        'xl': '16px',
        '2xl': '20px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.04)',
        'DEFAULT': '0 2px 8px rgba(0, 0, 0, 0.04)',  // 卡片阴影
        'md': '0 4px 12px rgba(0, 0, 0, 0.06)',
        'lg': '0 8px 24px rgba(0, 0, 0, 0.08)',
        'hover': '0 4px 16px rgba(90, 143, 110, 0.12)',  // 悬停阴影
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}