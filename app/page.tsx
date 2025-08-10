import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <div>
      <Alert variant="destructive">
        <Terminal />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components and dependencies to your app using the cli.
        </AlertDescription>
      </Alert>
      <Button>Click me</Button>
      <Checkbox />
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <Dialog>
          {/* 모달 열기 버튼 */}
          <DialogTrigger asChild>
            <Button className="rounded-full bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 text-lg shadow-lg">
              모달 열기
            </Button>
          </DialogTrigger>

          {/* 모달 내용 */}
          <DialogContent className="sm:max-w-[500px] rounded-2xl p-6 backdrop-blur-md border border-gray-200 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-800">
                예약하기
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                숙소 예약을 진행하시려면 아래 정보를 입력해주세요.
              </DialogDescription>
            </DialogHeader>

            {/* 모달 본문 */}
            <div className="space-y-4 mt-4">
              <input
                type="text"
                placeholder="이름"
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-500"
              />
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <DialogFooter className="mt-6 flex justify-end gap-2">
              <Button variant="outline">취소</Button>
              <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                예약 완료
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
