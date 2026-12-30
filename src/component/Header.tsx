import { Clapperboard, ScanLine, Sun } from "lucide-react";

export const Header = () => {
  return (
    <div>
      <div className="flex justify-between text-[24px] border  border-b-black pb-2.5 ">
        <div className="flex ">
          <div
            className="bg-orange-800 border rounded-1xl rounded-lg text-white w-[38px] h-[38px] flex justify-center items-center
          "
          >
            {" "}
            <Clapperboard />
          </div>
          Boc office
        </div>
        <div className="flex justify-center items-center gap-2.5">
          Now showing <ScanLine /> <Sun />
        </div>{" "}
      </div>
    </div>
  );
};
