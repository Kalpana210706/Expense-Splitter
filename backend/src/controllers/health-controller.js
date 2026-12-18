export function getHealth(_request, response) {
  response.json({ status: 'ok', message: 'Expense Splitter API is running' });
}
