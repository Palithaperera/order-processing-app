import type { Meta, StoryObj } from "@storybook/react";
import { OrderForm } from "../orders/OrderForm";

const meta: Meta<typeof OrderForm> = { component: OrderForm };
export default meta;
export const Primary: StoryObj<typeof OrderForm> = { args: {} };
