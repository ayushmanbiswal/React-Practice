import java.util.*;

public class trial {
    public static void binToDec (int binNum){
        int pow = 0;
        int myNum = binNum;
        int dec = 0;
        
        while (binNum >0){
            int ld = binNum % 10 ;
            dec = dec + (ld*(int)Math.pow(2,pow));
            pow++;
            binNum = binNum/10;
        }
        System.out.println("Decimal of "+myNum + "="+ dec);
    }
    public static void main(String args[]){

        binToDec(101);

    }
}