import BREAKPOINT from '@/constants/breakPoint';
import { COLOR_SCALE } from '@/constants/color';
import { createGlobalStyle } from 'styled-components';
import reset from 'styled-reset';

// GlobalStyles 설정
const GlobalStyles = createGlobalStyle` 
    ${reset};
    @font-face {
        font-family: "Pretendard";
        src: url('/fonts/Pretendard-Thin.woff2') format('woff2'), 
          url('/fonts/Pretendard-Thin.woff') format('woff');
        font-weight: 100;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-ExtraLight.woff') format('woff2'), 
         url('/fonts/Pretendard-ExtraLight.woff2') format('woff');
        font-weight: 200;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-Light.woff2') format('woff2'), 
         url('/fonts/Pretendard-Light.woff') format('woff');
        font-weight: 300;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-Regular.woff2') format('woff2'), 
         url('/fonts/Pretendard-Regular.woff') format('woff');
        font-weight: 400;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-Medium.woff2') format('woff2'), 
         url('/fonts/Pretendard-Medium.woff') format('woff');
        font-weight: 500;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-SemiBold.woff2') format('woff2'), 
         url('/fonts/Pretendard-SemiBold.woff') format('woff');
        font-weight: 600;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-Bold.woff2') format('woff2'), 
         url('/fonts/Pretendard-Bold.woff') format('woff');
        font-weight: 700;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-ExtraBold.woff2') format('woff2'), 
         url('/fonts/Pretendard-ExtraBold.woff') format('woff');
        font-weight: 800;
    }
    @font-face {
        font-family: "Pretendard";
        src:url('/fonts/Pretendard-Black.woff2') format('woff2'), 
         url('/fonts/Pretendard-Black.woff') format('woff');
        font-weight: 900;
    }

    @font-face {
        font-family: "JalnanGothic";
        src:url('/fonts/JalnanGothic.woff') format('woff'); 
        font-weight: normal;
        font-style: normal;
    }

    html,
    body {
      padding: 0;
      margin: 0;
      //마우스 드래그 방지
      user-select: none;
      -webkit-user-select: none;
    -ms-user-select: none;
    }
    html {
      font-size: 62.5%; //10px
    }

    @media (min-width: ${BREAKPOINT.LG}){
      html {
       font-size: 74.5%;
      }
    }

    body {
      font-size: 1rem;
      --top-height: 5rem;
      /* padding-top: var(--top-height); */
    }

    body a {
      color: inherit;
      text-decoration: none;
    }
    body em {
      font-style: normal;
    }
    body ul, body li {
      // 잠시 해제
      /* list-style: none; */
    }
    //icon용
    body i {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    //이미지 렌더링 오류 수정
    body img {
      image-rendering: -webkit-optimize-contrast;
      transform: translateZ(0);
      backface-visibility: hidden;
    }
    body b {
      font-weight: bold;
    }
    body * {
      line-height: 1;
      box-sizing: border-box;
      padding: 0;
      margin: 0;
      font-family: 'Pretendard','sans-serif';
    }
    body input,  body textarea { 
      -moz-user-select: auto;
      -webkit-user-select: auto;
      -ms-user-select: auto;
      user-select: auto;
    }

    body input {
      border: none;
      appearance: none;
      -webkit-appearance: none;
      -ms-appearance: none;
      -o-appearance: none;
      -moz-appearance: none;
      background-color: transparent;
    }

    body input:-webkit-autofill,
    body input:-webkit-autofill:hover,
    body input:-webkit-autofill:focus,
    body input:-webkit-autofill:active {
      transition: background-color 5000s ease-in-out 0s;
      -webkit-transition: background-color 9999s ease-out;
      -webkit-box-shadow: 0 0 0px 1000px white inset !important;
    }
  
    
    body input:focus {
      outline: none;
    }
    body button {
      border: none;
      background: none;
      padding: 0;
      color: ${COLOR_SCALE.BLACK};
      cursor: pointer;
    }
    
    body .blind {
      display: block;
      overflow: hidden;
      position: absolute !important;
      width: 1px !important;
      height: 1px;
      font-size: 1px;
      line-height: 1px;
      clip: rect(1px, 1px, 1px, 1px);
    }
  
`;

export default GlobalStyles;
