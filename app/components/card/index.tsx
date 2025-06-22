"use client";

import "./style.css";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PiMoneyWavyFill } from "react-icons/pi";
import { IoIosArrowUp } from "react-icons/io";
import { transform } from "next/dist/build/swc/generated-native";

let Icon = ({
  type,
  isOpen,
  setIsOpen,
  select,
  bg,
}: {
  type: string;
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
  select: boolean;
  bg: boolean;
}) => {
  return (
    <div
      className="icon"
      onClick={setIsOpen ? () => setIsOpen(!isOpen) : undefined}
      style={{
        cursor: select ? "pointer" : "default",
        backgroundColor: bg ? "#252525" : "transparent",
      }}
    >
      {type === "money" && <PiMoneyWavyFill size={24} color="#fff" />}
      <div
        className="arrow-container"
        style={isOpen ? { transform: "rotate(180deg)" } : {}}
      >
        {type === "arrow" && <IoIosArrowUp size={20} color="#fff" />}
      </div>
    </div>
  );
};

let Title = () => {
  return (
    <div className="title">
      <Icon type="money" select={false} bg={true} />
      <div className="content">
        <h2>Sales Overview</h2>
        <h3>Your average sales for the past 7 days is $100K</h3>
      </div>
    </div>
  );
};

const infoVariants = {
  open: {
    height: "400px",
  },
  closed: {
    height: "0px",
  },
};

const chartBarVariants = {
  open: (i: number) => ({
    height: "100%",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3 + i * 0.02,
    },
  }),
  closed: {
    height: "0%",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.4, 1],
    },
  },
};

const weekVariants = {
  open: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.2 + 0.4,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
  closed: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.4, 1],
    },
  },
};
const weeks = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

let Card = () => {
  let [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card">
      <div className="header">
        <Title />
        <Icon
          type="arrow"
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          select={true}
          bg={false}
        />
      </div>
      <motion.div
        className="info"
        variants={infoVariants}
        animate={isOpen ? "open" : "closed"}
        transition={{
          duration: 0.5,
          ease: [0.4, 0, 0.4, 1],
        }}
      >
        <AnimatePresence>
          {isOpen && (
            <div className="info-container">
              <motion.div
                className="data"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { delay: 0 } }}
                transition={{
                  duration: 0.4,
                  delay: 0.2,
                  ease: [0.4, 0, 0.4, 1],
                }}
              >
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3,
                    ease: [0.4, 0, 0.4, 1],
                  }}
                >
                  $100K
                </motion.h2>
                <div className="data-info">
                  <h3>Sales +0%</h3>
                  <h3>Customers 32</h3>
                </div>
              </motion.div>
              <div className="chart-container">
                <div className="chart">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="chart-bar"
                      custom={i}
                      variants={chartBarVariants as any}
                      animate={isOpen ? "open" : "closed"}
                      style={{
                        backgroundColor:
                          Math.random() > 0.9
                            ? "var(--shade)"
                            : "var(--dark-green)",
                      }}
                    ></motion.div>
                  ))}
                </div>
                <div className="chart-bottom"></div>
                <div className="weeks">
                  {weeks.map((week, i) => (
                    <motion.div
                      className="week-item"
                      key={i}
                      custom={i}
                      variants={weekVariants as any}
                      initial="closed"
                      animate={isOpen ? "open" : "closed"}
                    >
                      <div className="week-item-line"></div>
                      <h3>{week}</h3>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Card;
