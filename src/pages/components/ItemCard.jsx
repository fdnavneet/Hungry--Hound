import { FiPlus, FiMinus } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { cartActions } from "../../redux/slices/CartSlice";
import { toast } from "react-hot-toast";

const ItemCard = ({ id, name, price, img, qty }) => {
  const dispatch = useDispatch();
  
  const removeAddeditem = () => {
    dispatch(
      cartActions.removeFromCart({
        id,
        name,
        img,
        price,
        qty,
      }),
      toast(`${name} Removed!`, {
        icon: "👏",
      })
    );
  };

  const addQty = () => {
    dispatch(cartActions.incrementQty({ id }));
  };

  const deleteQty = () => {
    qty > 1 ? dispatch(cartActions.decrementQty({ id })) : (qty = 0);
  };

  return (
    <>
      <div className="flex gap-2 shadow-md rounded-lg p-2 mb-3 ">
        <MdDelete
          onClick={removeAddeditem}
          className="absolute right-7 text-gray-600 cursor-pointer"
        />
        <img src={img} alt="" className="w-[50px] h-[50px] " />

        <div className="leading-5">
          <h2 className="font-bold text-gray-800">{name}</h2>
          <div className="flex justify-between">
            <span className="text-green-500 font-bold">₹{price}</span>
            <div className="flex justify-center items-center gap-2 absolute right-7">
              <FiPlus
                onClick={addQty}
                className="border-2 border-gray-600 text-gray-600 hover:text-white hover:bg-green-500 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer"
              />
              <span>{qty}</span>
              <FiMinus
                onClick={deleteQty}
                className="border-2 border-gray-600 text-gray-600 hover:text-white hover:bg-green-500 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ItemCard;
