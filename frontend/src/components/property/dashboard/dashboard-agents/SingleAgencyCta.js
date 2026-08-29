import useAuthStore from "@/services/auth.service";
import Image from "next/image";




const SingleAgencyCta = () => {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <>
      <div className="agent-single d-sm-flex align-items-center">
        <div className="single-img mb30-sm">
          {/* <Image
            width={172}
            height={172}
            src={"/images/team/agency-1.png"}
            style={{borderRadius:'50%',objectFit:'cover'}}
            alt="agents"
          /> */}
        </div>
        {/* End single image */}
        <div className="single-contant ml30 ml0-xs">
          <h2 className="title mb-0 text-white">{user?.agency?.title}</h2>
          <p className="fz15 text-white">
            Company Agent at <b>{user?.agency?.title}</b>
          </p>
          <div className="agent-meta mb15 d-md-flex align-items-center">
            <a className="text fz15 pe-2 bdrr1 text-white" href="#">
              <i className="fas fa-star fz10 review-color2 pr10" />
              {/* {agentData.reviews} */}
            </a>
            <a className="text fz15 pe-2 ps-2 bdrr1 text-white" href="#">
              <i className="flaticon-call pe-1" />
              {user?.agency?.contact}
            </a>
            <a className="text fz15 ps-2 text-white" href="#">
              <i className="flaticon-smartphone pe-1" />
              {user?.agency?.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleAgencyCta;
