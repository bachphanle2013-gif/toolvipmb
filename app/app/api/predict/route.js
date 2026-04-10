export async function GET() {
  let score = {};

  for (let i = 0; i < 100; i++) {
    let key = i.toString().padStart(2, "0");
    score[key] = 0;
  }

  let data = [
    "87332","12987","45678","99821","77654",
    "34567","11223","88990","66778","99001"
  ];

  data.forEach((num) => {
    let last2 = num.slice(-2);
    score[last2] += 1;
  });

  let sorted = Object.entries(score)
    .sort((a, b) => b[1] - a[1])
    .map(i => i[0]);

  return Response.json({
    top3: sorted.slice(0,3),
    top10: sorted.slice(0,10),
    top3_3digit: sorted.slice(0,3).map(n=>"7"+n),
    top4digit: [
      sorted[0]+sorted[1],
      sorted[1]+sorted[2],
      sorted[0]+sorted[2]
    ]
  });
}
