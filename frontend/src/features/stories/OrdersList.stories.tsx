import type { Meta, StoryObj } from "@storybook/react";
import { OrdersList } from "../orders/OrdersList";

const meta: Meta<typeof OrdersList> = { component: OrdersList };
export default meta;
export const Default: StoryObj<typeof OrdersList> = {
  args: {
    orders: [
      { id: "abc", customerName: "Alice", productId: 1, status: "Pending" },
    ],
  },
};
