import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  Box,
  InlineStack,
} from "@shopify/polaris";
import {
  ProductIcon,
  OrderIcon,
  PersonIcon,
  PageIcon,
  NoteIcon,
  MoneyIcon,
} from "@shopify/polaris-icons";
import { TitleBar } from "@shopify/app-bridge-react";
import { PRODUCTS_COUNT_QUERY, CUSTOMERS_COUNT_QUERY, POSTS_COUNT_QUERY, ORDERS_COUNT_QUERY, PAGES_COUNT_QUERY, TOTAL_SALES_QUERY } from "app/graphql/graphql";
import { authenticate } from "app/shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);
  const [productsCount, customersCount, postsCount, ordersCount, pagesCount, totalSales] = await Promise.all([
    admin.graphql(PRODUCTS_COUNT_QUERY),
    admin.graphql(CUSTOMERS_COUNT_QUERY),
    admin.graphql(POSTS_COUNT_QUERY),
    admin.graphql(ORDERS_COUNT_QUERY),
    admin.graphql(PAGES_COUNT_QUERY),
    admin.graphql(TOTAL_SALES_QUERY),
  ]);
  const [productsCountData, customersCountData, postsCountData, ordersCountData, pagesCountData, totalSalesData] = await Promise.all([
    productsCount.json(),
    customersCount.json(),
    postsCount.json(),
    ordersCount.json(),
    pagesCount.json(),
    totalSales.json(),
  ]);
  return json({ productsCount: productsCountData.data.productsCount.count, customersCount: customersCountData.data.customersCount.count ,
    postsCount: postsCountData.data.blogsCount.count,
    ordersCount: ordersCountData.data.ordersCount.count,
    pagesCount: pagesCountData.data.pagesCount.count,
    totalSales: totalSalesData.data.orders.edges.reduce((sum: number, order: any) => sum + parseFloat(order.node.totalPriceSet.shopMoney.amount), 0),
  });
  
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<any>;
  color?: string;
}

function StatCard({ title, value, icon: Icon, color = "base" }: StatCardProps) {
  return (
    <Card>
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center">
          <BlockStack gap="200">
            <Text as="h3" variant="headingMd">
              {title}
            </Text>
            <Text as="p" variant="heading2xl">
              {value}
            </Text>
          </BlockStack>
          <Box
            padding="300"
            background="bg-surface-secondary"
            borderRadius="200"
          >
            <Icon />
          </Box>
        </InlineStack>
      </Box>
    </Card>
  );
}

export default function Index() { 
  const loaderData = useLoaderData<typeof loader>();
  const { productsCount, customersCount, postsCount, ordersCount, pagesCount, totalSales } = loaderData;
  // Static mock data for the dashboard
  const statCards = [
    {
      title: "Total Products",
      value: productsCount,
      icon: ProductIcon,
      color: "success",
    },
    {
      title: "Total Orders",
      value: ordersCount,
      icon: OrderIcon,
      color: "info",
    },
    {
      title: "Total Customers",
      value: customersCount,
      icon: PersonIcon,
      color: "warning",
    },
    {
      title: "Total Pages",
      value: pagesCount,
      icon: PageIcon,
      color: "attention",
    },
    {
      title: "Total Articles",
      value: postsCount,
      icon: NoteIcon,
      color: "magic",
    },
    {
      title: "Total Sales",
      value:totalSales,
      icon: MoneyIcon,
      color: "success",
    },
  ];

  return (
    <Page>
      <TitleBar title="Store Statistics" />
      <BlockStack gap="500">
        <Layout>
          <Layout.Section>
            <Card>
              <Box padding="400">
                <BlockStack gap="300">
                  <Text as="h1" variant="headingLg">
                    Store Overview
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Get insights into your store's performance with these key metrics.
                  </Text>
                </BlockStack>
              </Box>
            </Card>
          </Layout.Section>
        </Layout>

        <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              <Text as="h2" variant="headingMd">
                Key Metrics
              </Text>
              <Layout>
                <Layout.Section variant="oneThird">
                  <BlockStack gap="400">
                    <StatCard
                      title={statCards[0].title}
                      value={statCards[0].value}
                      icon={statCards[0].icon}
                      color={statCards[0].color}
                    />
                    <StatCard
                      title={statCards[1].title}
                      value={statCards[1].value}
                      icon={statCards[1].icon}
                      color={statCards[1].color}
                    />
                  </BlockStack>
                </Layout.Section>
                <Layout.Section variant="oneThird">
                  <BlockStack gap="400">
                    <StatCard
                      title={statCards[2].title}
                      value={statCards[2].value}
                      icon={statCards[2].icon}
                      color={statCards[2].color}
                    />
                    <StatCard
                      title={statCards[3].title}
                      value={statCards[3].value}
                      icon={statCards[3].icon}
                      color={statCards[3].color}
                    />
                  </BlockStack>
                </Layout.Section>
                <Layout.Section variant="oneThird">
                  <BlockStack gap="400">
                    <StatCard
                      title={statCards[4].title}
                      value={statCards[4].value}
                      icon={statCards[4].icon}
                      color={statCards[4].color}
                    />
                    <StatCard
                      title={statCards[5].title}
                      value={statCards[5].value}
                      icon={statCards[5].icon}
                      color={statCards[5].color}
                    />
                  </BlockStack>
                </Layout.Section>
              </Layout>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
