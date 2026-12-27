// index.html 의 클래스를 바꾸면 다시 만들어 <style id="tw"> 안에 넣을 것:
//   echo "@tailwind base;@tailwind components;@tailwind utilities;" | npx tailwindcss@3.4.17 -i - --minify
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            colors: { explorer: { navyDark: '#0f172a', navyMain: '#1e3a8a', navyLight: '#3b82f6', bg: '#f8fafc' } },
            fontFamily: { sans: ['"Pretendard Variable"', 'Pretendard', '-apple-system', 'sans-serif'] }
        }
    }
};
