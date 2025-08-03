// farmus_frontend/src/components/Icons.tsx
/**
 * 아이콘 컴포넌트들을 정의하는 파일입니다.
 * Styled Components와 SVG를 사용하여 재사용 가능한 아이콘을 만듭니다.
 */
import React from 'react';
import styled from 'styled-components';
import { IconProps } from '../types'; // src/types/index.ts에서 IconProps 임포트

// StyledIcon 컴포넌트 정의
const StyledIcon = styled.svg.withConfig({
  // shouldForwardProp을 사용하여 'color', 'size', 'filled'와 같은 비표준 prop들이
  // 실제 <svg> DOM 요소로 전달되는 것을 방지합니다.
  shouldForwardProp: (prop) => !['color', 'size', 'filled'].includes(prop as string),
})<IconProps & { filled?: boolean }>`
  width: ${(props) => props.size || 24}px;
  height: ${(props) => props.size || 24}px;
  flex-shrink: 0; /* 아이콘이 줄어들지 않도록 */

  /* 아이콘의 색상은 fill 또는 stroke를 통해 제어합니다. */
  /* props.color가 제공되면 그 값을 사용하고, 아니면 currentColor (부모 텍스트 색상)를 사용합니다. */
  fill: ${(props) => props.color || 'currentColor'};
  stroke: ${(props) => props.color || 'currentColor'}; /* 기본적으로 선 색상도 color prop을 따르도록 */

  /* 단색 아이콘의 경우 stroke는 none으로, fill만 color prop을 따르도록 설정할 수 있습니다. */
  /* fill: ${(props) => props.color || 'currentColor'}; */
  /* stroke: none; */
`;

// --- 개별 아이콘 컴포넌트 정의 ---

// 로고 아이콘
/**
 * Farm:Us 로고 아이콘 컴포넌트입니다.
 * SVG <text> 요소를 사용하여 Pretendard 폰트를 적용하고 있습니다.
 * @param {number} [size=100] - 아이콘의 너비와 높이.
 * @param {string} [color='#191F28'] - 아이콘의 색상.
 */
export const LogoIcon: React.FC<IconProps> = ({ size = 100, color = '#191F28' }) => (
  // StyledIcon에 color prop을 전달하여 내부에서 fill/stroke를 제어
  <StyledIcon width={size} height={size * (50/ 100)} viewBox="0 0 86 24" fill="none" xmlns="http://www.w3.org/2000/svg" color={color}>
    {/* text 요소의 fill은 currentColor로 설정하여 StyledIcon의 fill을 따르도록 */}
    <text 
    x="0" 
    y="20" 
    font-family="Pretendard, sans-serif" // Pretendard 폰트로 변경
    font-size="50" 
    fill="#00AB55" 
    font-weight="bold" 
    textLength="100" 
    lengthAdjust="spacingAndGlyphs">
    Farm:Us
  </text>
  </StyledIcon>
);