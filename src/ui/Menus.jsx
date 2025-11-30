import { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { HiEllipsisVertical } from "react-icons/hi2";
import styled from "styled-components";
import { useOutsideClick } from "../hooks/useOutsideClick";

const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: fixed;

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);

  right: ${({ $position }) => ($position?.x ? $position.x : 0)}px;
  top: ${({ $position }) => ($position?.y ? $position.y : 0)}px;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;

const MenusContext = createContext();

function Menus({ children }) {
  const [openId, setOpenId] = useState("");
  const [position, setPosition] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null); // 👈 the button for the open menu

  const open = (id) => setOpenId(id);
  const close = () => {
    setOpenId("");
    setPosition(null);
    setAnchorEl(null);
  };

  // recompute position from the anchor element
  useEffect(() => {
    if (!openId || !anchorEl) return;

    function updatePosition() {
      const rect = anchorEl.getBoundingClientRect();

      setPosition({
        x: window.innerWidth - rect.width - rect.x,
        y: rect.height + rect.y + 8,
      });
    }

    // compute once on open
    updatePosition();

    const main = document.querySelector("main");

    // listen to all possible scroll/resize sources
    // window.addEventListener("scroll", updatePosition, { passive: true });
    // window.addEventListener("resize", updatePosition);
    if (main)
      main.addEventListener("scroll", updatePosition, { passive: true });

    return () => {
      // window.removeEventListener("scroll", updatePosition);
      // window.removeEventListener("resize", updatePosition);
      if (main) main.removeEventListener("scroll", updatePosition);
    };
  }, [openId, anchorEl]);

  return (
    <MenusContext.Provider
      value={{
        openId,
        open,
        close,
        position,
        setPosition, // still here if you need it
        setAnchorEl, // 👈 new: used by Toggle
      }}
    >
      {children}
    </MenusContext.Provider>
  );
}

function Toggle({ id }) {
  const { openId, open, close, setAnchorEl } = useContext(MenusContext);

  function handleClick(e) {
    e.stopPropagation();
    const button = e.currentTarget;
    if (!openId || openId !== id) {
      setAnchorEl(button); // 👈 tell Menus which element to track
      open(id);
    } else {
      close();
    }
  }

  return (
    <StyledToggle onClick={handleClick}>
      <HiEllipsisVertical />
    </StyledToggle>
  );
}

function List({ id, children }) {
  const { openId, position, close } = useContext(MenusContext);
  const ref = useOutsideClick(close, false);
  if (openId !== id) return null;
  if (position === null) return null;

  return createPortal(
    <StyledList $position={position} ref={ref}>
      {children}
    </StyledList>,
    document.body
  );
}

function Button({ icon, children, onClick }) {
  const { close } = useContext(MenusContext);
  function handleClick() {
    onClick?.();
    close();
  }

  return (
    <li>
      <StyledButton onClick={handleClick}>
        {icon}
        <span>{children}</span>
      </StyledButton>
    </li>
  );
}

Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;

export default Menus;
