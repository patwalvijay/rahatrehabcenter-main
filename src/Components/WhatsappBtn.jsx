import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const WhatsappBtn = (props) => {
  return (
    <div>
      <a
        href={`https://api.whatsapp.com/send?phone=${props.number}&text=hello.`}
        class="fixed w-[50px] h-[50px] bottom-4 right-4 md:w-[60px] md:h-[60px] md:bottom-8 md:right-8 flex justify-center items-center rounded-full bg-[#25d366] text-white text-[30px] text-center z-50"
        target="_blank"
      >
        <FontAwesomeIcon icon={faWhatsapp} />
      </a>
    </div>
  );
};

export default WhatsappBtn;
