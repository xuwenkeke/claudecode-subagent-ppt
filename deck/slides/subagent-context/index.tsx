import { type DesignSystem, type Page, type SlideMeta } from '@open-slide/core';
import { Slide } from './components';
import { slidesData } from './slides';

export const design: DesignSystem = {
  palette: { bg: '#0E0E0E', text: '#F5F5F5', accent: '#FF6363' },
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
    body: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 28 },
  radius: 14,
};

const Page1: Page = () => <Slide data={slidesData[0]} />;
const Page2: Page = () => <Slide data={slidesData[1]} />;
const Page3: Page = () => <Slide data={slidesData[2]} />;
const Page4: Page = () => <Slide data={slidesData[3]} />;
const Page5: Page = () => <Slide data={slidesData[4]} />;
const Page6: Page = () => <Slide data={slidesData[5]} />;
const Page7: Page = () => <Slide data={slidesData[6]} />;
const Page8: Page = () => <Slide data={slidesData[7]} />;
const Page9: Page = () => <Slide data={slidesData[8]} />;
const Page10: Page = () => <Slide data={slidesData[9]} />;
const Page11: Page = () => <Slide data={slidesData[10]} />;
const Page12: Page = () => <Slide data={slidesData[11]} />;
const Page13: Page = () => <Slide data={slidesData[12]} />;
const Page14: Page = () => <Slide data={slidesData[13]} />;
const Page15: Page = () => <Slide data={slidesData[14]} />;
const Page16: Page = () => <Slide data={slidesData[15]} />;
const Page17: Page = () => <Slide data={slidesData[16]} />;
const Page18: Page = () => <Slide data={slidesData[17]} />;
const Page19: Page = () => <Slide data={slidesData[18]} />;
const Page20: Page = () => <Slide data={slidesData[19]} />;
const Page21: Page = () => <Slide data={slidesData[20]} />;
const Page22: Page = () => <Slide data={slidesData[21]} />;
const Page23: Page = () => <Slide data={slidesData[22]} />;
const Page24: Page = () => <Slide data={slidesData[23]} />;
const Page25: Page = () => <Slide data={slidesData[24]} />;
const Page26: Page = () => <Slide data={slidesData[25]} />;
const Page27: Page = () => <Slide data={slidesData[26]} />;
const Page28: Page = () => <Slide data={slidesData[27]} />;
const Page29: Page = () => <Slide data={slidesData[28]} />;

export const meta: SlideMeta = {
  title: 'ClaudeCode SubAgent 使用经验分享',
  createdAt: '2026-07-15T00:00:00Z',
};

export default [
  Page1, Page2, Page3, Page4, Page5, Page6, Page7, Page8, Page9, Page10,
  Page11, Page12, Page13, Page14, Page15, Page16, Page17, Page18, Page19, Page20,
  Page21, Page22, Page23, Page24, Page25, Page26, Page27, Page28, Page29
] satisfies Page[];
