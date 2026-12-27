module tb_digital_clovk;
  reg clk_1hz;
  reg reset;
  wire [5:0]seconds;
  wire [5:0]minutes;
  wire[4:0]hours;
  digital_clock uut(
    .clk_1hz(clk_1hz),
    .reset(reset),
    .seconds(seconds),
    .minutes(minutes),
    .hours(hours)
  );
  initial begin 
    reset=1;
    #10
    reset=0;
    #100
    $finish;
  end 
  initial begin
    $monitor("Time=%0t | H=%0d M=%0d S=%0d",$time,hours,minutes,seconds);
  end
endmodule












  
  
