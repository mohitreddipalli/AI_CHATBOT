export function generatePerformanceInsights(
  data: any[]
) {
  const completedTasks = data.filter(
    (item) => item.completed
  ).length

  const pendingTasks = data.length - completedTasks

  return {
    summary: "Performance analytics generated",
    insights: [
      `Completed Tasks: ${completedTasks}`,
      `Pending Tasks: ${pendingTasks}`,
    ],
    recommendations: [
      "Improve task completion speed",
      "Reduce overdue submissions",
    ],
    confidence: "high",
  }
}