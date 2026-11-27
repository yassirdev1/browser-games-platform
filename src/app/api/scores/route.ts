import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
 const gameSlug=request.nextUrl.searchParams.get("game");
 try {
  const scores=await prisma.score.findMany({where:gameSlug?{game:{slug:gameSlug}}:undefined,include:{game:{select:{slug:true,title:true}},user:{select:{username:true}}},orderBy:[{value:"desc"},{createdAt:"asc"}],take:10});
  return NextResponse.json({scores});
 } catch { return NextResponse.json({scores:[],unavailable:true}); }
}
export async function POST(request: NextRequest) {
 const body:unknown=await request.json().catch(()=>null);
 if(!body||typeof body!=="object")return NextResponse.json({error:"Invalid JSON body"},{status:400});
 const data=body as Record<string,unknown>;
 if(typeof data.gameSlug!=="string"||!/^[a-z0-9-]{2,40}$/.test(data.gameSlug))return NextResponse.json({error:"Invalid gameSlug"},{status:400});
 if(typeof data.value!=="number"||!Number.isSafeInteger(data.value)||data.value<0||data.value>1_000_000)return NextResponse.json({error:"Score must be a whole number between 0 and 1,000,000"},{status:400});
 try {
  const game=await prisma.game.findUnique({where:{slug:data.gameSlug}});
  if(!game)return NextResponse.json({error:"Game not found"},{status:404});
  const score=await prisma.score.create({data:{value:data.value,gameId:game.id},select:{id:true,value:true,createdAt:true}});
  return NextResponse.json({score},{status:201});
 } catch { return NextResponse.json({error:"Database unavailable. Configure DATABASE_URL and run migrations."},{status:503}); }
}
