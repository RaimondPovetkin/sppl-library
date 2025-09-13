import type { Meta, StoryObj } from '@storybook/vue3-vite';
import TagBage from './TagBage.vue';
import type { TagBageProps } from './TagBage.types';

const meta = {
  title: 'Example/TagBage',
  component: TagBage,
  tags: ['autodocs'],
  argTypes: {
    tags: { control: 'object' },
    size: { control: { type: 'text' }},
    canRemove: { control: 'boolean' },
    tagId: { control: 'number' },
  },
  args: {
    tags: [],
    size: 'md',
    canRemove: false,
    tagId: 1,
  },
} satisfies Meta<TagBageProps>;

export default meta;
type Story = StoryObj<TagBageProps>;

export const Primary: Story = {
  args: {
    tags: [{
        color: "FFEAEA",
        created_by_id: 3,
        id: 11,
        name: "Yazaki Yazaki"
    }],
    size: 'md',
    canRemove: false,
    tagId: 11
  },
};

export const WithRemove: Story = {
  args: {
    tags: [{
        color: "E3F2FD",
        created_by_id: 1,
        id: 22,
        name: "Frontend"
    }],
    size: 'md',
    canRemove: true,
    tagId: 22
  },
};

export const SmallMode: Story = {
  args: {
    tags: [{
        color: "F3E5F5",
        created_by_id: 2,
        id: 33,
        name: "Vue.js Component"
    }],
    size: 'sm',
    canRemove: false,
    tagId: 33
  },
};

export const SuperSmallMode: Story = {
  args: {
    tags: [{
        color: "E8F5E8",
        created_by_id: 4,
        id: 44,
        name: "Backend API"
    }],
    size: 'xs',
    canRemove: true,
    tagId: 44
  },
};
