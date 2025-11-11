"use client";
import { PageWrapper } from "@/src/components/elements/pageWrapper";
import { Button, Iconify } from "@/src/components/elements";
import { barChatdata, biaxialData, budget, cards } from "@/src/utils/constants";
import { budgetColor, cn } from "@/src/utils/helpers";
import { useMemo } from "react";
import { LineChart } from "@mantine/charts";
import { BarChart } from "@mantine/charts";

const DashboardPage = () => {
  const platformBudget = useMemo(() => {
    return budget.map((each) => ({
      ...each,
      color: budgetColor(each.progress),
    }));
  }, [budget]);

  return (
    <PageWrapper isLoading={false} toastLoading className="space-y-6">
      <div className="flex items-center gap-4 justify-between">
        <h1 className="lag_text font-bold">Marketing</h1>

        <div className="flex border-b-2 border-r-2">
          {["7 Days", "14 Days", "1 Month"].map((each, i) => (
            <Button
              key={i}
              variant="outlineGray"
              title={each}
              size="sm"
              customStyle={cn(
                "w-max rounded-none font-semibold!",
                i === 0 && "text-primary"
              )}
            />
          ))}
        </div>
      </div>

      <section className="grid grid-cols-2 gap-5">
        <div className="grid grid-cols-2 gap-5">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded p-5 border border-theme-border space-y-2"
            >
              <div className="space-y-1">
                <p className="font-semibold sm_text">{card.title}</p>
                <h1 className="font-bold xlag_text">{card.value}</h1>
              </div>

              <div className="flex items-end gap-4 justify-between">
                <div>
                  <p className="xs_text">Previous</p>
                  <p className="sm_text font-semibold">{card.previous}</p>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <Iconify icon={card.icon} className="text-4xl text-primary" />

                  <div>
                    <p className="xs_text">Progress</p>
                    <p
                      className={cn(
                        "sm_text font-semibold",
                        card.isUp ? "text-primary" : "text-danger"
                      )}
                    >
                      {card.progress}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 border border-theme-border rounded space-y-4">
          <p className="font-semibold sm_text">Acquisition vs Cost</p>
          <LineChart
            h={300}
            data={biaxialData}
            dataKey="name"
            withRightYAxis
            yAxisLabel="uv"
            rightYAxisLabel="pv"
            series={[
              { name: "uv", color: "pink.6" },
              { name: "pv", color: "cyan.6", yAxisId: "right" },
            ]}
          />
        </div>

        <div className="bg-white p-4 border border-theme-border rounded space-y-4">
          <p className="font-semibold sm_text">Traffic Source</p>
          <BarChart
            h={300}
            data={barChatdata}
            dataKey="month"
            type="stacked"
            series={[
              { name: "Smartphones", color: "teal.4" },
              { name: "Laptops", color: "teal.3" },
              { name: "Tablets", color: "teal.2" },
            ]}
          />
        </div>

        <div className="bg-white p-4 border border-theme-border rounded space-y-4">
          <p className="font-semibold sm_text">Budget Platform</p>

          <div className="space-y-4">
            {platformBudget.map((each, i) => (
              <div key={i} className="flex items-center gap-4">
                <Iconify icon={each.icon} className="text-2xl flex-none" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-4 font-medium xs_text">
                    <p>Remaining: {each.value}</p>
                    <p>{each.progress}%</p>
                  </div>

                  <div
                    className={"h-2 w-full rounded-full"}
                    style={{
                      backgroundColor: `${each.color}30`,
                    }}
                  >
                    <div
                      className={"h-full rounded-full"}
                      style={{
                        width: `${each.progress}%`,
                        backgroundColor: each.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default DashboardPage;
