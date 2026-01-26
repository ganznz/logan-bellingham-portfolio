import type { Meta, StoryObj } from "@storybook/react"
import OutlineButton from "./OutlineButton"

const meta: Meta<typeof OutlineButton> = {
  component: OutlineButton,
}

export default meta
type Story = StoryObj<typeof OutlineButton>

export const GenericButton: Story = {
  args: {
    children: "Default Button",
  },
}

export const ButtonCustomColour: Story = {
  args: {
    children: "Custom Colour Button",
    className: "border-red-500 text-red-500 hover:bg-red-500",
  },
}

export const ButtonGradient: Story = {
  args: {
    children: "Gradient Button",
    className: "border-none muted-gradient-bg text-white",
  },
}

export const ButtonWithHref: Story = {
  args: {
    children: "I go somewhere!",
    href: "https://loganbelly.com",
  },
}

export const ButtonSlideUp: Story = {
  args: {
    children: "Slide Up Button",
    transitionStyle: "slide-up",
  },
}

export const ButtonsFlexContainer: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <OutlineButton {...args} transitionStyle="slide-up" className="flex-1">
          First Button
        </OutlineButton>
        <OutlineButton {...args} transitionStyle="slide-up" className="flex-1">
          Second Button
        </OutlineButton>
      </div>
      <OutlineButton
        {...args}
        className="border-none muted-gradient-bg text-white hover:brightness-120"
      >
        Third Button
      </OutlineButton>
    </div>
  ),
}
