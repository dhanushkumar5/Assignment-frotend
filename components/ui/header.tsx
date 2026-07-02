import Image from "next/image"
import { Typography } from "./typography"

export const Header = () => {
  return (
    <>
      <section className="flex w-full flex-col items-center gap-[102px] p-6 text-center">
        <Image
          src={"/logo/CompanyLogo.svg"}

          alt="alkye Logo"
          width={100}
          height={100}
          priority
        />
        <div className="item-center flex w-full flex-col gap-2">
          <Typography
            variant="h2"
            weight="bold"
            size={"heading"}
            className="border-none pb-0 text-center"
          >
            alkye
          </Typography>
          <Typography
            variant="p"

            className="text-center text-2xl leading-none font-normal tracking-normal text-[#6D6D6D]"
          >
            The easiest test you will ever do
          </Typography>
        </div>
      </section>
    </>
  )
}
