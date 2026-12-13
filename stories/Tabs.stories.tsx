import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabsList, TabsRoot, TabsTrigger } from '../src/components/Tabs';
import { ThemeProvider } from '../src/theme/ThemeProvider';

const meta = { title: 'Components/Tabs', component: TabsList } satisfies Meta<typeof TabsList>;
export default meta;

const modes = ['推荐', '探索', '合作', '挑战', '创作', '竞速', '解谜', '自由练习'];

export const LabeledOverflow: StoryObj<typeof meta> = {
  render: () => (
    <ThemeProvider>
      <div style={{ display: 'grid', gap: '1rem', maxWidth: '22rem' }}>
        {(['default', 'line'] as const).map((variant) => (
          <TabsRoot key={variant} defaultValue={variant === 'line' ? '自由练习' : '推荐'}>
            <TabsList variant={variant} overflowDisplay="label" overflowLabel="更多玩法">
              {modes.map((mode) => (
                <TabsTrigger key={mode} value={mode}>
                  {mode}
                </TabsTrigger>
              ))}
            </TabsList>
          </TabsRoot>
        ))}
      </div>
    </ThemeProvider>
  ),
};
