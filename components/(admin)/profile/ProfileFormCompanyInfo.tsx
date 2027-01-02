import { ProfileType } from "@/types/profile.types";
import {
  inputClassProfile,
  labelClassProfile,
  sectionClassProfile,
} from "./profileForm.styles";
import CartTittle from "@/components/ui/CartTittle";
import CartSubtTittle from "@/components/ui/CartSubTittle";

type UserProps = {
  user: ProfileType | null;
};

const ProfileFormCompanyInfo = ({ user }: UserProps) => {
  return (
    <section className={sectionClassProfile}>
      <div className="mb-6 border-b border-border pb-5">
        <CartTittle> Informacje o firmie</CartTittle>
        <CartSubtTittle>
          Podstawowe informacje identyfikujące dewelopera
        </CartSubtTittle>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="developerName" className={labelClassProfile}>
            Nazwa dewelopera *
          </label>
          <input
            id="developerName"
            name="developerName"
            type="text"
            required
            placeholder="Nazwa firmy"
            defaultValue={user?.developerName ?? ""}
            className={inputClassProfile}
          />
        </div>
        <div>
          <label htmlFor="vatNumber" className={labelClassProfile}>
            NIP *
          </label>
          <input
            id="vatNumber"
            name="vatNumber"
            type="text"
            required
            placeholder="Numer NIP"
            defaultValue={user?.vatNumber ?? ""}
            className={inputClassProfile}
          />
        </div>
      </div>
    </section>
  );
};

export default ProfileFormCompanyInfo;
