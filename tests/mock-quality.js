// Existing production/RH tests stay isolated from the live quality service.
export async function mockEmptyQuality(page) {
  await page.route('**/api/quality-defects?**',route=>{
    const query=new URL(route.request().url()).searchParams;
    return route.fulfill({json:{status:'empty',from:query.get('from'),to:query.get('to'),records:[],reviewCount:0}});
  });
}
export async function mockEmptySorting(page) {
  await page.route('**/api/quality-sorting?**',route=>{
    const query=new URL(route.request().url()).searchParams;
    return route.fulfill({json:{status:'empty',from:query.get('from'),to:query.get('to'),records:[]}});
  });
}
