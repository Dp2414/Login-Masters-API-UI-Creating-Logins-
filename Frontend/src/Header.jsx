import React from 'react'

const Header = () => {
  return (
    <nav>
      <div className="flex  bg-[#eb9f11] p-4">
        <img src="/logo.png" className="w-25" alt="Logo" />
        {/* <img
          src="https://wpastra.com/wp-content/uploads/2019/05/astra-logo.svg"
          alt=""
          className="mx-10 w-35"
        /> */}
        <h1 className="text-[20px] font-bold ml-[40px]">
          🔥 Diwali Special offer Get up to 60% off on Each and every product{" "}
          for our users
          <span> Coupon</span> <span>Code :</span>{" "}
          <span className="text-[#0C073C] ml-5 text-[30px] outline outline-dotted outline-2 outline-offset-4">
            SpecialUser100
          </span>
        </h1>
      </div>
    </nav>
  );
}

export default Header
